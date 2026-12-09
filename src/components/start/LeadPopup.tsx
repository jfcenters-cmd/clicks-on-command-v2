"use client";

import { useEffect, useRef } from "react";
import { OPEN_FORM_EVENT } from "./OpenFormButton";
import { StartForm } from "./StartForm";
import { trackFunnelStep } from "./pixel";

/**
 * The pop-up that holds the call-request form. Rendered once per page; opened by any OpenFormButton.
 * Uses the browser's own <dialog>, so focus, the Escape key and the dimmed background come for free.
 */
export function LeadPopup() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const open = () => {
      const dialog = dialogRef.current;
      if (!dialog || dialog.open) return;
      dialog.showModal();
      trackFunnelStep("FormOpen");
      // The yes or no question comes first, so the cursor is not put in a text field.
    };
    window.addEventListener(OPEN_FORM_EVENT, open);
    return () => window.removeEventListener(OPEN_FORM_EVENT, open);
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="sp-dialog"
      aria-labelledby="sp-dialog-title"
      onClick={(e) => {
        // A click on the dimmed area outside the box closes the pop-up.
        if (e.target === dialogRef.current) dialogRef.current?.close();
      }}
    >
      <div className="sp-dialog-box">
        <button
          type="button"
          className="sp-dialog-close"
          aria-label="Close"
          onClick={() => dialogRef.current?.close()}
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M3 3l12 12M15 3L3 15" />
          </svg>
        </button>
        <p className="sp-dialog-step">Step 1 of 2</p>
        <h2 id="sp-dialog-title" className="sp-dialog-title">
          Claim up to $1,000 in ad spend
        </h2>
        <p className="sp-dialog-sub">One question, then where to reach you. Then pick a time for a 15-minute call.</p>
        <StartForm
          fields="match"
          layout="popup"
          submitLabel="Next: pick my call time"
          onStartTyping={() => trackFunnelStep("FormStart")}
        />
      </div>
    </dialog>
  );
}
