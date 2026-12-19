"use client";

import { prefillContactForm } from "../../lib/contactPrefill";

/** Jumps to the contact form with the subject and message already filled in. */
export default function RequestCodeButton({ subject, message, label, ariaLabel, className }) {
  return (
    <a href="#contact" aria-label={ariaLabel} className={className} onClick={() => prefillContactForm({ subject, message })}>
      {label}
    </a>
  );
}
