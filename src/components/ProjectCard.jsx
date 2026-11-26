import { Link } from "react-router-dom";
import Icon from "./Icon";

/** Screenshot card that opens the project's case study. */
function ProjectCard({ project, index, wide = false, detailed = false, eager = false }) {
  const { id, title, category, summary, description, tags, image, type, metrics = [] } = project;

  return (
    <Link
      to={`/work/${id}`}
      aria-label={`${title} case study`}
      className={`card card-hover group flex h-full flex-col ${
        wide ? "lg:grid lg:grid-cols-[1.35fr_1fr]" : ""
      }`}
    >
      <div
        className={`relative aspect-video overflow-hidden border-b border-line bg-ink-800 ${
          wide ? "lg:aspect-auto lg:h-full lg:min-h-[360px] lg:border-b-0 lg:border-r" : ""
        }`}
      >
        <img
          src={image.src}
          srcSet={image.srcSet}
          sizes={
            wide
              ? "(min-width: 1024px) 660px, 100vw"
              : "(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
          }
          width="1280"
          height="720"
          alt={`${title} interface screenshot`}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.04]"
        />
      </div>

      <div className={`flex flex-1 flex-col p-5 sm:p-6 ${wide ? "lg:justify-center lg:p-10" : ""}`}>
        <div className="flex items-center justify-between font-mono text-[0.7rem] uppercase tracking-[0.18em]">
          <span className="text-cyan">
            {String(index + 1).padStart(2, "0")} / {category}
          </span>
          <span className="text-muted">{type}</span>
        </div>

        <h3
          className={`mt-3 flex items-start justify-between gap-3 font-semibold tracking-tight ${
            wide ? "text-2xl lg:text-4xl" : "text-xl sm:text-2xl"
          }`}
        >
          <span className="link-line">{title}</span>
          <span className="mt-0.5 inline-flex h-9 w-9 flex-none items-center justify-center rounded-full border border-line text-muted transition duration-500 ease-out-expo group-hover:border-cyan group-hover:bg-cyan group-hover:text-on-accent">
            <Icon name="arrowRight" size={16} />
          </span>
        </h3>

        {metrics.length > 0 && (
          <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            {metrics.slice(0, 2).map((m) => (
              <div key={m.label} className="flex flex-col">
                <dt className="order-2 font-mono text-[0.68rem] uppercase tracking-[0.16em]">
                  {m.label}
                </dt>
                <dd
                  className={`order-1 font-display font-semibold leading-none tabular-nums text-cyan ${
                    wide ? "text-4xl lg:text-5xl" : "text-3xl"
                  }`}
                >
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <p className={`mt-4 leading-relaxed ${wide ? "text-base lg:text-lg" : "text-[0.95rem]"}`}>
          {detailed ? description : summary}
        </p>

        <ul className="mt-auto flex flex-wrap gap-2 pt-5">
          {tags.map((tag) => (
            <li key={tag} className="chip">
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}

export default ProjectCard;
