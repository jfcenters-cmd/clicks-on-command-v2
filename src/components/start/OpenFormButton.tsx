"use client";

/** Window event the pop-up listens for. Any number of buttons can open the one pop-up. */
export const OPEN_FORM_EVENT = "coc:open-form";

/** The page's one action: opens the pop-up form. */
export function OpenFormButton({ children }: { children: React.ReactNode }) {
  return (
    <button
      type="button"
      className="sp-cta"
      onClick={() => window.dispatchEvent(new Event(OPEN_FORM_EVENT))}
    >
      {children}
    </button>
  );
}
