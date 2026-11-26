import { Fragment } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import Reveal from "../components/Reveal";
import ProjectCard from "../components/ProjectCard";
import WorkList from "../components/WorkList";
import ArticleList from "../components/ArticleList";
import { projectById, projects } from "../data/projects";
import { articles, profile, services, socials, stack, stats } from "../data/site";
import portraitSm from "../assets/web/portrait-480.webp";
import portraitLg from "../assets/web/portrait-800.webp";

const featured = projects.filter((p) => p.featured);
const more = projects.filter((p) => !p.featured);

function SocialLinks({ className = "" }) {
  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {socials.map((s) => (
        <li key={s.name}>
          <a
            href={s.url}
            target={s.url.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={s.name}
            className="icon-btn"
          >
            <Icon name={s.icon} size={18} />
          </a>
        </li>
      ))}
    </ul>
  );
}

function Hero() {
  return (
    <section className="shell grid items-center gap-14 pb-20 pt-32 sm:pt-40 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16 lg:pb-24">
      <div>
        <p className="inline-flex animate-rise items-center gap-2.5 rounded-full border border-line bg-tint/[0.03] py-1.5 pl-3 pr-4 font-mono text-xs text-fg">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-pulse-dot rounded-full bg-emerald-500" />
            <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          {profile.availability}
        </p>

        <h1
          className="mt-7 animate-rise text-[clamp(2.9rem,8.5vw,6rem)] font-semibold leading-[0.95] tracking-[-0.035em]"
          style={{ animationDelay: "80ms" }}
        >
          Hi, I&apos;m <span className="text-cyan">{profile.firstName}.</span>
        </h1>

        <p
          className="mt-6 max-w-2xl animate-rise font-display text-[clamp(1.3rem,2.6vw,1.75rem)] leading-snug text-fg"
          style={{ animationDelay: "160ms" }}
        >
          {profile.pitch}
        </p>

        <p
          className="mt-5 max-w-xl animate-rise text-lg leading-relaxed"
          style={{ animationDelay: "240ms" }}
        >
          {profile.intro}
        </p>

        <div
          className="mt-9 flex animate-rise flex-wrap items-center gap-3"
          style={{ animationDelay: "320ms" }}
        >
          <Link to="/#work" className="btn btn-primary">
            See my work
            <Icon name="arrowRight" size={18} />
          </Link>
          <a href={profile.resumeUrl} download={profile.resumeFileName} className="btn btn-ghost">
            <Icon name="download" size={18} />
            Download CV
          </a>
        </div>

        <div
          className="mt-9 flex animate-rise flex-wrap items-center gap-x-5 gap-y-4"
          style={{ animationDelay: "400ms" }}
        >
          <SocialLinks />
          <span className="flex items-center gap-1.5 font-mono text-xs text-muted">
            <Icon name="pin" size={14} />
            {profile.location}
          </span>
        </div>
      </div>

      {/* Portrait: flat frame, caption on a solid plate */}
      <figure
        className="relative mx-auto w-full max-w-[340px] animate-rise lg:max-w-[380px]"
        style={{ animationDelay: "200ms" }}
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-line bg-night">
          <img
            src={portraitSm}
            srcSet={`${portraitSm} 480w, ${portraitLg} 800w`}
            sizes="(min-width: 1024px) 380px, 340px"
            width="800"
            height="1000"
            alt={`Portrait of ${profile.firstName} ${profile.lastName}`}
            fetchpriority="high"
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
          <figcaption className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl border border-white/10 bg-night/80 px-4 py-3 backdrop-blur-md">
            <span>
              <span className="block font-display text-sm font-medium text-snow">
                {profile.firstName} {profile.lastName}
              </span>
              <span className="block font-mono text-[0.65rem] uppercase tracking-[0.16em] text-[#22d3ee]">
                {profile.role}
              </span>
            </span>
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-snow/70">
              {profile.brand}
            </span>
          </figcaption>
        </div>
      </figure>
    </section>
  );
}

function Proof() {
  return (
    <section aria-label="At a glance" className="shell">
      <Reveal as="dl" className="hairline-grid grid-cols-2 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col gap-1 p-6 sm:p-8">
            <dt className="order-2 font-mono text-[0.68rem] uppercase leading-snug tracking-[0.16em]">
              {s.label}
            </dt>
            <dd
              className={`order-1 font-display text-4xl font-semibold tabular-nums sm:text-5xl ${
                s.highlight ? "text-cyan" : "text-fg"
              }`}
            >
              {s.value}
            </dd>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

function SectionHead({ num, label, title, children }) {
  return (
    <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="eyebrow">
          <span className="eyebrow-num">{num}</span>
          {label}
        </p>
        <h2 className="mt-3 max-w-2xl text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.05] tracking-tight">
          {title}
        </h2>
      </div>
      {children}
    </Reveal>
  );
}

function Work() {
  return (
    <section id="work" className="shell pt-24 sm:pt-32">
      <SectionHead num="01" label="Selected work" title="Products I've helped build.">
        <Link to="/pages/projects" className="btn btn-ghost self-start md:self-auto">
          All projects
          <Icon name="arrowRight" size={18} />
        </Link>
      </SectionHead>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {featured.map((project, i) => (
          <Reveal
            key={project.id}
            delay={i === 0 ? 0 : (i - 1) * 90}
            className={i === 0 ? "md:col-span-3" : ""}
          >
            <ProjectCard project={project} index={i} wide={i === 0} eager={i === 0} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16">
        <h3 className="font-mono text-xs font-normal uppercase tracking-[0.22em] text-muted">
          More projects
        </h3>
      </Reveal>
      <div className="mt-4">
        <WorkList projects={more} />
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="shell pt-24 sm:pt-32">
      <SectionHead num="02" label="What I bring" title="Where I can help your team." />

      <Reveal className="hairline-grid mt-12 md:grid-cols-2">
        {services.map((s, i) => (
          <div key={s.title} className="flex flex-col p-7 sm:p-9">
            <span className="font-mono text-xs text-violet-soft">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 text-xl font-semibold sm:text-2xl">{s.title}</h3>
            <p className="mt-3 text-[0.98rem] leading-relaxed">{s.text}</p>
            <p className="mt-auto pt-6 font-mono text-xs text-muted">
              Done it at{" "}
              {s.proof.map((id, j) => {
                const p = projectById(id);
                return (
                  <Fragment key={id}>
                    {j > 0 && (j === s.proof.length - 1 ? " and " : ", ")}
                    <Link
                      to={`/work/${id}`}
                      className="text-fg underline decoration-line underline-offset-4 transition-colors hover:text-cyan hover:decoration-cyan"
                    >
                      {p.title}
                    </Link>
                  </Fragment>
                );
              })}
            </p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

function Toolbox() {
  return (
    <section id="stack" className="shell pt-24 sm:pt-32">
      <SectionHead num="03" label="Toolbox" title="The stack I ship with." />

      <dl className="mt-12 border-t border-line">
        {stack.map((s, i) => (
          <Reveal
            key={s.group}
            delay={i * 60}
            className="grid gap-4 border-b border-line py-6 md:grid-cols-[13rem_1fr] md:items-center"
          >
            <dt className="font-display text-lg font-medium text-fg">{s.group}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line bg-tint/[0.03] px-3.5 py-1.5 text-sm text-fg"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}

function Writing() {
  return (
    <section id="writing" className="shell pt-24 sm:pt-32">
      <SectionHead num="04" label="Writing" title="Notes on building for the web.">
        <Link to="/pages/blog" className="btn btn-ghost self-start md:self-auto">
          All articles
          <Icon name="arrowRight" size={18} />
        </Link>
      </SectionHead>

      <div className="mt-10">
        <ArticleList articles={articles.slice(0, 3)} />
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="shell pt-24 sm:pt-32">
      <Reveal className="card px-6 py-14 sm:px-14 sm:py-20">
        <p className="eyebrow">
          <span className="eyebrow-num">05</span>
          Contact
        </p>
        <h2 className="mt-4 max-w-3xl text-[clamp(2.25rem,6vw,4.25rem)] font-semibold leading-[1.02] tracking-tight">
          Let&apos;s build something people <span className="text-cyan">rely on.</span>
        </h2>
        <p className="mt-6 max-w-xl text-lg">
          I&apos;m open to full-time frontend roles and contract work. Tell me about
          your team or product and I&apos;ll reply within a day.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a href={`mailto:${profile.email}`} className="btn btn-primary">
            <Icon name="mail" size={18} />
            {profile.email}
          </a>
          <a href={profile.resumeUrl} download={profile.resumeFileName} className="btn btn-ghost">
            <Icon name="download" size={18} />
            Download CV
          </a>
        </div>
      </Reveal>
    </section>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <Proof />
      <Work />
      <Services />
      <Toolbox />
      <Writing />
      <Contact />
    </>
  );
}

export default Home;
