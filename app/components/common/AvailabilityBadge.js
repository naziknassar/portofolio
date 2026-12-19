import { t } from "../../i18n";

export default function AvailabilityBadge({ className = "" }) {
  return (
    <p
      className={`items-center gap-2 whitespace-nowrap rounded-full border border-gray-200 bg-white/80 py-1 pl-2.5 pr-3.5 text-xs font-medium text-gray-700 shadow-sm backdrop-blur dark:border-gray-700 dark:bg-gray-800/70 dark:text-gray-200 ${className}`}
    >
      <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
      </span>
      {t("availability")}
    </p>
  );
}
