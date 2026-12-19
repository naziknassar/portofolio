import Image from "next/image";
import Link from "next/link";
import { personalInfo } from "../../data/constants";
import { t } from "../../i18n";

// The short texts a project card tells, in order. A card may leave "decision" out.
const STORY_FIELDS = ["problem", "built", "decision", "result"];

const BUTTON =
  "inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500";
const PRIMARY_BUTTON = `${BUTTON} bg-teal-700 text-white hover:bg-teal-800`;
const OUTLINE_BUTTON = `${BUTTON} border border-gray-300 text-gray-800 hover:bg-gray-100 dark:border-gray-500 dark:text-gray-100 dark:hover:bg-gray-700`;

// Private repos get a pre-filled email so a recruiter or client can ask for read access in one click.
function requestAccessLink(title) {
  const subject = encodeURIComponent(t("portfolio.requestSubject", { title }));
  const body = encodeURIComponent(t("portfolio.requestBody", { title }));
  return `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
}

export default function ProjectCard({ href, codeHref, image, title, tags, ...story }) {
  const picture = <Image className="h-full w-full object-cover object-top" src={image} alt={title} />;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-lg transition duration-200 hover:-translate-y-1 hover:shadow-xl dark:bg-gray-800">
      <div className="h-64 shrink-0">
        {href ? (
          <Link
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            aria-hidden="true"
            className="block h-full"
          >
            {picture}
          </Link>
        ) : (
          picture
        )}
      </div>
      <div className="flex-1 px-6 py-5">
        <h3 className="mb-4 text-xl font-bold dark:text-white">{title}</h3>
        <dl className="space-y-3">
          {STORY_FIELDS.filter((field) => story[field]).map((field) => (
            <div key={field}>
              <dt className="text-xs font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-400">
                {t(`portfolio.labels.${field}`)}
              </dt>
              <dd className="text-base text-gray-700 dark:text-gray-300">{story[field]}</dd>
            </div>
          ))}
        </dl>
      </div>
      <ul className="flex flex-wrap gap-2 px-6 pb-5" aria-label={t("portfolio.technologies")}>
        {tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 ring-1 ring-inset ring-gray-200 dark:bg-gray-700/60 dark:text-gray-200 dark:ring-gray-600"
          >
            {tag}
          </li>
        ))}
      </ul>
      <div className="flex gap-3 px-6 pb-6">
        {href && (
          <Link
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("portfolio.liveDemoFor", { title })}
            className={PRIMARY_BUTTON}
          >
            {t("portfolio.liveDemo")}
          </Link>
        )}
        {codeHref && (
          <Link
            href={codeHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("portfolio.codeFor", { title })}
            className={OUTLINE_BUTTON}
          >
            {t("portfolio.code")}
          </Link>
        )}
        {!codeHref && (
          <a
            href={requestAccessLink(title)}
            aria-label={t("portfolio.requestCodeFor", { title })}
            className={OUTLINE_BUTTON}
          >
            {t("portfolio.requestCode")}
          </a>
        )}
      </div>
    </article>
  );
}
