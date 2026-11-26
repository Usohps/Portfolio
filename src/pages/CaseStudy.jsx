import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Icon from "../components/Icon";
import Reveal from "../components/Reveal";
import { projects } from "../data/projects";
import { profile } from "../data/site";

// Static class names so Tailwind keeps them in the build
const LG_COLS = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
};

const hostOf = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};

function CaseStudy() {
  const { id } = useParams();
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index];

  useEffect(() => {
    if (!project) return undefined;
    const previous = document.title;
    document.title = `${project.title} — ${profile.firstName} ${profile.lastName}`;
    return () => {
      document.title = previous;
    };
  }, [project]);

  if (!project) return <Navigate to="/pages/projects" replace />;

  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  // Only facts that have a value are shown; role and year fill in later.
  const facts = [
    { label: "Role", value: project.role },
    { label: "When", value: project.year },
    { label: "Sector", value: project.category },
    { label: "Platform", value: project.type === "mobile" ? "Mobile" : "Web" },
  ].filter((f) => f.value);

  return (
    <article className="shell pt-32 sm:pt-40">
      <Link
        to="/pages/projects"
        className="inline-flex min-h-[44px] animate-rise items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-fg"
      >
        <Icon name="arrowLeft" size={16} />
        All projects
      </Link>

      <header className="mt-6 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="eyebrow animate-rise" style={{ animationDelay: "40ms" }}>
            Case study
          </p>
          <h1
            className="mt-4 animate-rise text-[clamp(2.6rem,7vw,5rem)] font-semibold leading-[1] tracking-tight"
            style={{ animationDelay: "80ms" }}
          >
            {project.title}
          </h1>
          <p
            className="mt-6 max-w-2xl animate-rise font-display text-xl leading-snug text-fg sm:text-2xl"
            style={{ animationDelay: "140ms" }}
          >
            {project.summary}
          </p>
        </div>
        {project.live === false ? (
          <span
            className="inline-flex min-h-[48px] animate-rise items-center gap-2 self-start rounded-full border border-line px-5 font-mono text-xs uppercase tracking-[0.14em] text-muted lg:self-auto"
            style={{ animationDelay: "200ms" }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-muted" aria-hidden="true" />
            Live site currently offline
          </span>
        ) : (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary animate-rise self-start lg:self-auto"
            style={{ animationDelay: "200ms" }}
          >
            Visit live site
            <Icon name="arrowUpRight" size={18} />
          </a>
        )}
      </header>

      {/* Usage numbers lead the page — they're the strongest proof */}
      {project.metrics.length > 0 && (
        <dl
          aria-label="Impact"
          className={`hairline-grid mt-12 animate-rise ${
            project.metrics.length > 1 ? "grid-cols-2" : "grid-cols-1"
          }`}
          style={{ animationDelay: "220ms" }}
        >
          {project.metrics.map((m) => (
            <div key={m.label} className="flex flex-col gap-2 p-6 sm:p-8">
              <dt className="order-2 font-mono text-[0.7rem] uppercase tracking-[0.16em]">
                {m.label}
              </dt>
              <dd className="order-1 font-display text-[clamp(2.5rem,7vw,4.5rem)] font-semibold leading-none tabular-nums text-cyan">
                {m.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      <dl
        className={`hairline-grid animate-rise grid-cols-2 ${LG_COLS[facts.length]} ${
          project.metrics.length > 0 ? "mt-5" : "mt-12"
        }`}
        style={{ animationDelay: "240ms" }}
      >
        {facts.map((f, i) => (
          <div
            key={f.label}
            className={`p-5 sm:p-6 ${
              // An odd last cell spans the row on phones so no empty cell shows
              facts.length % 2 && i === facts.length - 1 ? "col-span-2 lg:col-span-1" : ""
            }`}
          >
            <dt className="font-mono text-[0.68rem] uppercase tracking-[0.16em]">{f.label}</dt>
            <dd className="mt-1.5 font-display text-lg text-fg">{f.value}</dd>
          </div>
        ))}
        <div className="col-span-full p-5 sm:p-6">
          <dt className="font-mono text-[0.68rem] uppercase tracking-[0.16em]">Stack</dt>
          <dd className="mt-3">
            <ul className="flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>

      {/* Screenshot in a simple browser frame */}
      <figure
        className="mt-10 animate-rise overflow-hidden rounded-2xl border border-line bg-ink-900"
        style={{ animationDelay: "300ms" }}
      >
        <div className="flex h-10 items-center gap-3 border-b border-line px-4">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
          </span>
          <span className="truncate font-mono text-xs text-muted">{hostOf(project.url)}</span>
        </div>
        <img
          src={project.image.large}
          srcSet={project.image.srcSet}
          sizes="(min-width: 1152px) 1088px, 100vw"
          width="1280"
          height="720"
          alt={`${project.title} interface screenshot`}
          fetchpriority="high"
          decoding="async"
          className="aspect-video w-full object-cover object-top"
        />
      </figure>

      <div className="mt-16 grid gap-12 lg:grid-cols-[13rem_1fr] lg:gap-16">
        <Reveal as="h2" className="font-mono text-xs font-normal uppercase tracking-[0.22em] text-cyan">
          Overview
        </Reveal>
        <Reveal as="p" className="max-w-3xl text-lg leading-relaxed text-fg/90">
          {project.description}
        </Reveal>

        <Reveal as="h2" className="font-mono text-xs font-normal uppercase tracking-[0.22em] text-cyan">
          Highlights
        </Reveal>
        <Reveal as="ul" className="max-w-3xl border-t border-line">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-4 border-b border-line py-4 text-lg text-fg">
              <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 flex-none rotate-45 bg-cyan" />
              {h}
            </li>
          ))}
        </Reveal>

      </div>

      <nav aria-label="More case studies" className="hairline-grid mt-20 sm:grid-cols-2">
        <Link to={`/work/${prev.id}`} className="group flex flex-col gap-2 p-6 sm:p-8">
          <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted">
            <Icon name="arrowLeft" size={14} />
            Previous
          </span>
          <span className="font-display text-xl font-medium text-fg transition-colors group-hover:text-cyan sm:text-2xl">
            {prev.title}
          </span>
        </Link>
        <Link to={`/work/${next.id}`} className="group flex flex-col items-end gap-2 p-6 text-right sm:p-8">
          <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted">
            Next
            <Icon name="arrowRight" size={14} />
          </span>
          <span className="font-display text-xl font-medium text-fg transition-colors group-hover:text-cyan sm:text-2xl">
            {next.title}
          </span>
        </Link>
      </nav>
    </article>
  );
}

export default CaseStudy;
