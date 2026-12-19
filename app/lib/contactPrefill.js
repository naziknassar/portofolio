export const CONTACT_PREFILL_EVENT = "contact:prefill";

/** Asks the contact form to fill in its subject and message. Does nothing if the form is not on the page. */
export function prefillContactForm(detail) {
  window.dispatchEvent(new CustomEvent(CONTACT_PREFILL_EVENT, { detail }));
}
