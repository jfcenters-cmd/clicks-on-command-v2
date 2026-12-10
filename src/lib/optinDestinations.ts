/**
 * Server-only: push validated opt-ins to Close CRM, Kit and/or Beehiiv.
 * Configure with env vars (never commit real keys).
 */

type OptInPayload = {
  firstName: string;
  lastName?: string;
  email: string;
  phone: string;
  phoneCountry?: string;
  /** Offer funnel (/start) only. */
  clinicName?: string;
  adSpend?: string;
  /** Offer pop-up: answer to "Do you currently have a body contouring service?" */
  hasService?: "yes" | "no";
  funnel?: "start";
  /** Text message consent boxes on the offer form (offer funnel only). */
  smsCare?: boolean;
  smsPromo?: boolean;
};

function closeLeadDisplayName(firstName: string, lastName?: string): string {
  const parts = [firstName.trim(), lastName?.trim()].filter(
    (p): p is string => Boolean(p && p.length > 0),
  );
  return parts.join(" ");
}

function closeOptInDescription(data: OptInPayload): string {
  if (data.funnel === "start") {
    return [
      "Source: clicksoncommand.com/start, $1K offer",
      data.hasService
        ? `Has a body contouring service: ${data.hasService === "yes" ? "Yes" : "No"}`
        : null,
      data.clinicName ? `Clinic: ${data.clinicName}` : null,
      data.adSpend ? `Monthly ad spend: ${data.adSpend}` : null,
      data.phoneCountry ? `Phone country (ISO): ${data.phoneCountry}` : null,
      `Text consent, call messages: ${data.smsCare ? "YES" : "No"}`,
      `Text consent, marketing: ${data.smsPromo ? "YES" : "No"}`,
    ]
      .filter((line): line is string => Boolean(line))
      .join("\n");
  }
  return data.phoneCountry
    ? `Phone country (ISO): ${data.phoneCountry}\nSource: clicks-on-command opt-in`
    : "Source: clicks-on-command opt-in";
}

function closeAuthHeader(apiKey: string): string {
  return `Basic ${Buffer.from(`${apiKey}:`, "utf8").toString("base64")}`;
}

type CloseContactHit = { id: string; lead_id: string; name?: string };

/** Find an existing lead via contact email (avoids duplicate leads on repeat opt-ins). */
async function findCloseContactByEmail(
  apiKey: string,
  email: string,
): Promise<CloseContactHit | null> {
  const res = await fetch("https://api.close.com/api/v1/data/search/", {
    method: "POST",
    headers: {
      Authorization: closeAuthHeader(apiKey),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: {
        type: "and",
        queries: [
          { type: "object_type", object_type: "contact" },
          {
            type: "has_related",
            this_object_type: "contact",
            related_object_type: "contact_email",
            related_query: {
              type: "field_condition",
              field: {
                type: "regular_field",
                object_type: "contact_email",
                field_name: "email",
              },
              condition: {
                type: "text",
                mode: "phrase",
                value: email,
              },
            },
          },
        ],
      },
      _fields: { contact: ["id", "lead_id", "name"] },
      results_limit: 1,
    }),
  });

  if (!res.ok) return null;

  const json = (await res.json().catch(() => null)) as {
    data?: Array<{ id?: string; lead_id?: string; name?: string }>;
  } | null;

  const row = json?.data?.[0];
  if (!row?.id || !row.lead_id) return null;
  return { id: row.id, lead_id: row.lead_id, name: row.name };
}

/** Close: HTTP Basic — API key as username, empty password. */
export async function syncCloseLead(data: OptInPayload): Promise<void> {
  const apiKey = process.env.CLOSE_API_KEY?.trim();
  if (!apiKey) return;

  const displayName = closeLeadDisplayName(data.firstName, data.lastName);
  const description = closeOptInDescription(data);
  /** In Close a lead is the company: use the clinic's name when the form asked for it. */
  const leadName = data.clinicName?.trim() || displayName;
  const headers = {
    Authorization: closeAuthHeader(apiKey),
    "Content-Type": "application/json",
  };

  const existing = await findCloseContactByEmail(apiKey, data.email);

  if (existing) {
    const res = await fetch(
      `https://api.close.com/api/v1/lead/${existing.lead_id}/`,
      {
        method: "PUT",
        headers,
        body: JSON.stringify({
          name: leadName,
          description,
          contacts: [
            {
              id: existing.id,
              name: displayName,
              emails: [{ email: data.email, type: "office" as const }],
              phones: [{ phone: data.phone, type: "mobile" as const }],
            },
          ],
        }),
      },
    );

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      console.error(
        "[optin] Close CRM update error:",
        res.status,
        text.slice(0, 500),
      );
    }
    return;
  }

  const res = await fetch("https://api.close.com/api/v1/lead/", {
    method: "POST",
    headers,
    body: JSON.stringify({
      name: leadName,
      contacts: [
        {
          name: displayName,
          emails: [{ email: data.email, type: "office" as const }],
          phones: [{ phone: data.phone, type: "mobile" as const }],
        },
      ],
      description,
    }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(
      "[optin] Close CRM error:",
      res.status,
      text.slice(0, 500),
    );
  }
}

/** Beehiiv v2: Bearer token + publication id in path. */
export async function syncBeehiivSubscription(
  data: Pick<OptInPayload, "firstName" | "email">,
): Promise<void> {
  const token = process.env.BEEHIIV_API_KEY?.trim();
  const publicationId = process.env.BEEHIIV_PUBLICATION_ID?.trim();
  if (!token || !publicationId) {
    console.warn(
      "[optin] Beehiiv skipped: set BEEHIIV_API_KEY and BEEHIIV_PUBLICATION_ID for production.",
    );
    return;
  }

  const body: Record<string, unknown> = {
    email: data.email,
    reactivate_existing: true,
    send_welcome_email: false,
    utm_source: "clicks-on-command",
  };

  const fieldName = process.env.BEEHIIV_FIRST_NAME_FIELD_NAME?.trim();
  if (fieldName) {
    body.custom_fields = [{ name: fieldName, value: data.firstName }];
  }

  const res = await fetch(
    `https://api.beehiiv.com/v2/publications/${publicationId}/subscriptions`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    },
  );

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(
      "[optin] Beehiiv error:",
      res.status,
      text.slice(0, 500),
    );
  }
}

/**
 * Kit tags in the "Clicks On Command Inc" Kit account (IDs are not secrets).
 * 26925286 = "Website opt-in clicksoncommand.com (CLAUDE)", every site opt-in.
 * 26925287 = "$1K offer call request /start (CLAUDE)", the /start offer funnel only.
 * Override with env vars if the tags are ever recreated.
 */
const KIT_TAG_ID_OPTIN_DEFAULT = "26925286";
const KIT_TAG_ID_START_DEFAULT = "26925287";

function kitTagIds(funnel: OptInPayload["funnel"]): string[] {
  const ids = [
    process.env.KIT_TAG_ID_OPTIN?.trim() || KIT_TAG_ID_OPTIN_DEFAULT,
    funnel === "start"
      ? process.env.KIT_TAG_ID_START?.trim() || KIT_TAG_ID_START_DEFAULT
      : undefined,
  ];
  return ids.filter((id): id is string => Boolean(id && /^\d+$/.test(id)));
}

/**
 * Kit (formerly ConvertKit) API v4: `X-Kit-Api-Key` header.
 * Creates the subscriber (or updates the first name if the email exists), then applies tags.
 * Docs: https://developers.kit.com/api-reference/subscribers/create-a-subscriber
 */
export async function syncKitSubscriber(
  data: Pick<OptInPayload, "firstName" | "email" | "funnel">,
): Promise<void> {
  const apiKey = process.env.KIT_API_KEY?.trim();
  if (!apiKey) {
    console.warn("[optin] Kit skipped: set KIT_API_KEY for production.");
    return;
  }

  const headers = {
    "X-Kit-Api-Key": apiKey,
    "Content-Type": "application/json",
  };

  const res = await fetch("https://api.kit.com/v4/subscribers", {
    method: "POST",
    headers,
    body: JSON.stringify({
      email_address: data.email,
      first_name: data.firstName,
    }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error("[optin] Kit error:", res.status, text.slice(0, 500));
    return;
  }

  // Tagging needs the subscriber to exist, so it runs after the create call.
  await Promise.allSettled(
    kitTagIds(data.funnel).map(async (tagId) => {
      const tagRes = await fetch(
        `https://api.kit.com/v4/tags/${tagId}/subscribers`,
        {
          method: "POST",
          headers,
          body: JSON.stringify({ email_address: data.email }),
        },
      );
      if (!tagRes.ok) {
        const text = await tagRes.text().catch(() => "");
        console.error(
          "[optin] Kit tag error:",
          tagId,
          tagRes.status,
          text.slice(0, 300),
        );
      }
    }),
  );
}
