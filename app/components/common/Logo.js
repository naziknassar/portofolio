/** The ND mark. The N follows the text colour, so it stays visible in both themes. */
export default function Logo({ className = "", accentClassName = "text-teal-600 dark:text-teal-300" }) {
  return (
    <svg viewBox="242 240 546 400" fill="currentColor" aria-hidden="true" focusable="false" className={className}>
      <path d="M242 240h110l140 237V240h96v400H478L338 403v237h-96z" />
      <path className={accentClassName} d="M588 240a200 200 0 0 1 0 400v-96a104 104 0 0 0 0-208z" />
    </svg>
  );
}
