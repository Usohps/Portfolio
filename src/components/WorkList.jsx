import { Link } from "react-router-dom";
import Icon from "./Icon";
import Reveal from "./Reveal";

/** Compact, scannable list of projects — one row each, linking to the case study. */
function WorkList({ projects }) {
  return (
    <ul className="border-t border-line">
      {projects.map((p, i) => {
        const headline = p.metrics?.[0];
        return (
          <Reveal as="li" key={p.id} delay={i * 50} className="border-b border-line">
            <Link
              to={`/work/${p.id}`}
              className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1.5 py-5 transition-[padding] duration-500 ease-out-expo hover:px-3 md:grid-cols-[13rem_1fr_9rem_auto] md:py-6"
            >
              <span className="font-display text-lg font-medium text-fg transition-colors group-hover:text-cyan">
                {p.title}
              </span>
              <span className="col-start-1 row-start-2 text-[0.95rem] md:col-start-auto md:row-start-auto">
                {p.summary}
              </span>

              {/* Usage number when we have one; platform otherwise */}
              {headline ? (
                <span className="col-start-1 row-start-3 flex items-baseline gap-2 md:col-start-auto md:row-start-auto md:flex-col md:gap-0.5">
                  <span className="font-display text-xl font-semibold leading-none tabular-nums text-cyan md:text-2xl">
                    {headline.value}
                  </span>
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted">
                    {headline.label}
                  </span>
                </span>
              ) : (
                <span className="hidden font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted md:block">
                  {p.type}
                </span>
              )}

              <span className="col-start-2 row-span-3 row-start-1 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition duration-500 ease-out-expo group-hover:border-cyan group-hover:bg-cyan group-hover:text-on-accent md:col-start-auto md:row-span-1 md:row-start-auto">
                <Icon name="arrowRight" size={16} />
              </span>
            </Link>
          </Reveal>
        );
      })}
    </ul>
  );
}

export default WorkList;
