"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  EDUCATION,
  PROFILE,
  PROJECTS,
  SERVICE_PILLARS,
  UI_COPY,
  type Locale,
  type ProjectCategory,
  type ServicePillar,
} from "@/data/portfolio";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function ServiceGlyph({ id }: { id: ServicePillar["id"] }) {
  if (id === "backend") {
    return (
      <svg viewBox="0 0 36 36" className="h-9 w-9 text-[#dc2626]" fill="none" stroke="currentColor" strokeWidth="1.6">
        <line x1="18" y1="3" x2="18" y2="33" />
        <line x1="3" y1="18" x2="33" y2="18" />
        <line x1="7.4" y1="7.4" x2="28.6" y2="28.6" />
        <line x1="28.6" y1="7.4" x2="7.4" y2="28.6" />
      </svg>
    );
  }
  if (id === "fullstack") {
    return (
      <svg viewBox="0 0 36 36" className="h-9 w-9 text-[#dc2626]" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="18" cy="18" r="14" />
        <circle cx="18" cy="18" r="9.5" />
        <circle cx="18" cy="18" r="5" />
        <circle cx="18" cy="18" r="1.5" fill="currentColor" />
      </svg>
    );
  }
  if (id === "iot") {
    return (
      <svg viewBox="0 0 36 36" className="h-9 w-9 text-[#dc2626]" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="13.5" cy="18" r="9.5" />
        <circle cx="22.5" cy="18" r="9.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" className="h-9 w-9 text-[#dc2626]" fill="none" stroke="currentColor" strokeWidth="2.4">
      <rect x="7" y="7" width="22" height="22" />
      <rect x="13" y="13" width="10" height="10" strokeWidth="1.4" />
    </svg>
  );
}

function AsteriskGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2">
      <line x1="12" y1="3" x2="12" y2="21" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
      <line x1="18.4" y1="5.6" x2="5.6" y2="18.4" />
    </svg>
  );
}

function SectionRail({ label }: { label: string }) {
  return (
    <div className="mb-6 flex items-center gap-2 lg:mb-0 lg:w-12 lg:shrink-0 lg:flex-col lg:items-center lg:justify-start lg:pt-1">
      <span className="h-2 w-2 rounded-full bg-[#dc2626]" />
      <span className="font-display text-xs font-bold uppercase tracking-[0.22em] text-zinc-200 lg:vertical-rail lg:text-sm">
        {label}
      </span>
    </div>
  );
}

export default function PortfolioClient() {
  const [locale, setLocale] = useState<Locale>("es");
  const [category, setCategory] = useState<ProjectCategory>("all");
  const [copied, setCopied] = useState(false);

  const t = UI_COPY[locale];

  const filteredProjects =
    category === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === category);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#0b0b0c] text-zinc-100">
      {/* Editorial Top Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0b0c]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a
            href="#top"
            className="flex items-center gap-1.5 font-display text-lg font-bold tracking-wider text-white"
          >
            <span>Y</span>
            <span className="h-2 w-2 rounded-full bg-[#dc2626]" />
            <span>M</span>
          </a>

          <nav className="hidden items-center gap-7 text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-400 md:flex">
            <a href="#projects" className="transition hover:text-white">
              {t.nav.projects}
            </a>
            <a href="#services" className="transition hover:text-white">
              {t.nav.services}
            </a>
            <a href="#philosophy" className="transition hover:text-white">
              {t.nav.philosophy}
            </a>
            <a href="#education" className="transition hover:text-white">
              {t.nav.education}
            </a>
            <a href="#contact" className="transition hover:text-white">
              {t.nav.contact}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <div
              role="group"
              aria-label="Language switcher"
              className="flex items-center border border-white/15 bg-zinc-950 p-0.5 font-mono text-[11px]"
            >
              <button
                type="button"
                onClick={() => setLocale("es")}
                className={`px-2 py-0.5 transition cursor-pointer ${
                  locale === "es"
                    ? "bg-[#dc2626] font-semibold text-white"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`px-2 py-0.5 transition cursor-pointer ${
                  locale === "en"
                    ? "bg-[#dc2626] font-semibold text-white"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                EN
              </button>
            </div>
            <span
              className="hidden h-2.5 w-2.5 rounded-full bg-[#dc2626] sm:inline-block"
              title="Available"
            />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Typography Column */}
            <div className="relative z-10 lg:col-span-7">
              <div className="mb-5 flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-400">
                <span className="h-2 w-2 rounded-full bg-[#dc2626]" />
                <span>{t.hero.eyebrow}</span>
              </div>

              <h1 className="font-display text-[3.5rem] font-bold uppercase leading-[0.95] tracking-[0.02em] text-white sm:text-[5.25rem] lg:text-[6.25rem]">
                <span className="block">{t.hero.headlineLines[0]}</span>
                <span className="block">{t.hero.headlineLines[1]}</span>
                <span className="block">{t.hero.headlineLines[2]}</span>
              </h1>

              <div className="mt-7 space-y-1 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400 sm:text-xs">
                <p>{t.hero.subtitleLine1}</p>
                <p className="text-zinc-300">{t.hero.subtitleLine2}</p>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.22em] text-white"
                >
                  <span className="border-b border-white/40 pb-1 transition group-hover:border-[#dc2626]">
                    {t.hero.ctaLabel}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#dc2626] text-white transition group-hover:scale-105 group-hover:bg-red-500">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </a>

                <div className="flex items-center gap-3 text-zinc-400">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition hover:border-[#dc2626] hover:text-white"
                  >
                    <GithubIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition hover:border-[#dc2626] hover:text-white"
                  >
                    <LinkedinIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Editorial Crimson Circle Composition */}
            <div className="relative flex items-center justify-center lg:col-span-5">
              {/* Signature giant crimson circle */}
              <div className="relative flex h-72 w-72 items-center justify-center sm:h-88 sm:w-88">
                <div className="absolute inset-0 rounded-full bg-[#dc2626]" />

                {/* Monochrome architectural profile card */}
                <div className="relative z-10 w-[86%] border border-white/15 bg-[#0e0e10]/95 p-6 shadow-2xl">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                    <span>PROFILE // 2026</span>
                    <span className="flex items-center gap-1.5 text-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#dc2626]" />
                      ACTIVE
                    </span>
                  </div>

                  <p className="mt-4 text-2xl font-bold uppercase leading-tight tracking-wide text-white sm:text-3xl">
                    {PROFILE.name}
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-zinc-400">
                    {PROFILE.location}
                  </p>

                  <div className="mt-5 space-y-2 border-t border-white/10 pt-4 font-mono text-[11px] text-zinc-300">
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-500">CORE</span>
                      <span>Python · Django · PostgreSQL</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-500">WEB</span>
                      <span>React · Next.js · Astro · TS</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-500">LEAD</span>
                      <span>DevPulse · 4–5 Devs</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Vertical hairline & right-aligned pillars (matching reference) */}
              <div className="hidden flex-col items-end justify-between self-stretch py-4 pl-6 xl:flex">
                <div className="flex flex-col items-center gap-1">
                  <span className="h-14 w-px bg-white/25" />
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  <span className="h-14 w-px bg-white/25" />
                </div>

                <div className="space-y-1 text-right font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                  {t.hero.pillars.map((pillar) => (
                    <div key={pillar}>{pillar}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BAND 1: FEATURED WORK / PROYECTOS (Informative — No Demo Button) */}
        <section id="projects" className="scroll-mt-20 border-t border-white/10 py-14 sm:py-20">
          <div className="flex flex-col lg:flex-row lg:gap-10">
            <SectionRail label={t.projects.rail} />

            <div className="flex-1">
              {/* Filter bar */}
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div className="flex flex-wrap gap-2">
                  {(["all", "fullstack", "backend-iot", "institutional"] as ProjectCategory[]).map(
                    (cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition cursor-pointer ${
                          category === cat
                            ? "border-[#dc2626] bg-[#dc2626] font-semibold text-white"
                            : "border-white/15 bg-transparent text-zinc-400 hover:border-white/40 hover:text-white"
                        }`}
                      >
                        {t.projects.filters[cat]}
                      </button>
                    )
                  )}
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                  01 — 05
                </span>
              </div>

              {/* Editorial Informative Project Grid */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    className="group flex flex-col justify-between border border-white/10 bg-[#111113] transition hover:border-[#dc2626]/60"
                  >
                    <div>
                      {/* Numbered Editorial Header */}
                      <div className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4">
                        <div className="flex items-baseline gap-3">
                          <span className="font-display text-2xl font-bold text-zinc-500 transition group-hover:text-[#dc2626]">
                            {project.index}
                          </span>
                          <div>
                            <h3 className="text-base font-bold uppercase tracking-wide text-white">
                              {project.name}
                            </h3>
                            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                              {project.organization} · {project.period}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Architectural Visual Strip */}
                      <div className="relative flex items-center justify-between border-b border-white/10 bg-[#17171a] px-5 py-3">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-300">
                          {project.status[locale]}
                        </span>
                        <span className="h-2 w-2 rounded-full bg-[#dc2626]" />
                      </div>

                      {/* Informative Body */}
                      <div className="p-5">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[#dc2626]">
                          {project.role[locale]}
                        </p>
                        <p className="mt-2 text-sm font-medium leading-snug text-zinc-100">
                          {project.tagline[locale]}
                        </p>
                        <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                          {project.description[locale]}
                        </p>

                        <div className="mt-4 border-t border-white/10 pt-4">
                          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                            {t.projects.highlightsLabel}
                          </p>
                          <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-zinc-300">
                            {project.highlights[locale].map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#dc2626]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Tech Stack + GitHub Repo Link */}
                    <div className="border-t border-white/10 px-5 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="border border-white/10 bg-zinc-950 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-200 transition hover:text-[#dc2626]"
                        >
                          <GithubIcon className="h-3.5 w-3.5" />
                          <span>{t.projects.repoLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                        <span className="font-mono text-[10px] text-zinc-600">
                          /{project.id}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}

                {/* Signature Crimson Circle Card (matches "MORE PROJECTS ON REQUEST" slot) */}
                {category === "all" && (
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex min-h-[260px] flex-col items-center justify-center border border-dashed border-white/15 bg-[#0f0f11] p-8 text-center transition hover:border-[#dc2626]"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#dc2626] text-white transition group-hover:scale-110">
                      <AsteriskGlyph className="h-7 w-7" />
                    </span>
                    <p className="mt-5 font-display text-lg font-bold uppercase tracking-[0.16em] text-white">
                      {t.projects.moreLabel}
                    </p>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                      {t.projects.moreSub} · {PROFILE.githubHandle}
                    </p>
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* BAND 2: WHAT I DO / QUÉ HAGO */}
        <section id="services" className="scroll-mt-20 border-t border-white/10 py-14 sm:py-20">
          <div className="flex flex-col lg:flex-row lg:gap-10">
            <SectionRail label={t.services.rail} />

            <div className="grid flex-1 grid-cols-1 divide-y divide-white/10 border border-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {SERVICE_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="flex flex-col justify-between bg-[#0e0e10] p-6 sm:border-b sm:border-white/10 lg:border-b-0"
                >
                  <div>
                    <ServiceGlyph id={pillar.id} />
                    <h3 className="mt-6 text-base font-bold uppercase tracking-wider text-white">
                      {pillar.title[locale]}
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                      {pillar.summary[locale]}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {pillar.skills.map((skill) => (
                        <span
                          key={skill}
                          className="border border-white/10 bg-zinc-950 px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 font-mono text-xs text-zinc-500">
                    {pillar.index}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BAND 3: METRICS STRIP + EDITORIAL SEAL */}
        <section className="border-t border-white/10 py-12 sm:py-16">
          <div className="grid grid-cols-2 items-center gap-8 lg:grid-cols-4">
            {t.metrics.items.map((item, idx) => (
              <div
                key={item.label}
                className={`${idx > 0 ? "lg:border-l lg:border-white/10 lg:pl-8" : ""}`}
              >
                <div className="font-display text-4xl font-bold text-white sm:text-5xl">
                  {item.value}
                </div>
                <p className="mt-2 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-zinc-400">
                  {item.label}
                </p>
              </div>
            ))}

            {/* Circular emblem with crimson asterisk */}
            <div className="flex justify-start lg:justify-end">
              <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-white/15 bg-[#111113]">
                <svg viewBox="0 0 120 120" className="h-full w-full">
                  <defs>
                    <path
                      id="sealCircle"
                      d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                    />
                  </defs>
                  <text
                    fill="#a1a1aa"
                    fontSize="8.5"
                    letterSpacing="2.4"
                    className="font-mono uppercase"
                  >
                    <textPath href="#sealCircle">{t.metrics.sealText}</textPath>
                  </text>
                </svg>
                <AsteriskGlyph className="absolute h-6 w-6 text-[#dc2626]" />
              </div>
            </div>
          </div>
        </section>

        {/* BAND 4: MY APPROACH / FILOSOFÍA */}
        <section id="philosophy" className="scroll-mt-20 border-t border-white/10 py-14 sm:py-20">
          <div className="flex flex-col lg:flex-row lg:gap-10">
            <SectionRail label={t.philosophy.rail} />

            <div className="grid flex-1 grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="font-display text-3xl font-bold uppercase leading-[0.94] text-white sm:text-4xl">
                  {t.philosophy.headlinePrefix}{" "}
                  <span className="text-[#dc2626]">{t.philosophy.headlineAccent}</span>
                </h2>
              </div>

              <div className="lg:col-span-4">
                <p className="text-sm leading-relaxed text-zinc-300">
                  {t.philosophy.body}
                </p>
              </div>

              {/* Monochrome card with bold crimson left bar (mirrors reference photo frame) */}
              <div className="relative lg:col-span-4">
                <div className="relative border border-white/10 bg-[#141416] p-6 pl-8">
                  <span className="absolute inset-y-4 left-0 w-2 bg-[#dc2626]" />
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    {t.philosophy.cardTag}
                  </p>
                  <h3 className="mt-2 text-lg font-bold uppercase tracking-wide text-white">
                    {t.philosophy.cardTitle}
                  </h3>
                  <ul className="mt-4 space-y-2 font-mono text-[11px] text-zinc-300">
                    {t.philosophy.cardLines.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BAND 5: EDUCATION / FORMACIÓN (3-column editorial cards) */}
        <section id="education" className="scroll-mt-20 border-t border-white/10 py-14 sm:py-20">
          <div className="flex flex-col lg:flex-row lg:gap-10">
            <SectionRail label={t.education.rail} />

            <div className="flex-1">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                {EDUCATION.map((edu, index) => (
                  <div
                    key={edu.institution}
                    className="flex flex-col justify-between border border-white/10 bg-[#111113] p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-display text-3xl font-bold leading-none text-[#dc2626]">
                          0{index + 1}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                          {edu.period[locale]}
                        </span>
                      </div>

                      <p className="mt-4 text-xs leading-relaxed text-zinc-300">
                        {edu.details[locale]}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-white/10 pt-4">
                      <p className="text-sm font-bold uppercase tracking-wider text-white">
                        {edu.institution}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                        {edu.degree[locale]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border border-white/10 bg-[#0e0e10] px-5 py-3.5 font-mono text-xs">
                <span className="uppercase tracking-[0.2em] text-[#dc2626]">
                  {t.education.languagesLabel}
                </span>
                <span className="text-zinc-300">{t.education.languages}</span>
              </div>
            </div>
          </div>
        </section>

        {/* BAND 6: LET'S CONNECT / CONTACTO (Crimson Curved Right Panel) */}
        <section id="contact" className="scroll-mt-20 border-t border-white/10 py-14 sm:py-20">
          <div className="flex flex-col lg:flex-row lg:gap-10">
            <SectionRail label={t.contact.rail} />

            <div className="grid flex-1 grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              <div className="flex flex-col justify-center lg:col-span-4">
                <h2 className="font-display text-4xl font-bold uppercase leading-[0.9] text-white sm:text-5xl">
                  <span className="block">{t.contact.headlineLine1}</span>
                  <span className="block">{t.contact.headlineLine2}</span>
                  <span className="block text-[#dc2626]">{t.contact.headlineAccent}</span>
                </h2>
              </div>

              <div className="flex flex-col justify-center lg:col-span-4">
                <p className="text-sm leading-relaxed text-zinc-300">
                  {t.contact.body}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="group inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-white"
                  >
                    <span className="border-b border-white/40 pb-1 transition group-hover:border-[#dc2626]">
                      {t.contact.sendLabel}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#dc2626] text-white transition group-hover:scale-105">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 border border-white/15 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-300 transition hover:border-[#dc2626] hover:text-white cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>{t.contact.copiedLabel}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{t.contact.copyLabel}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Signature Crimson Curved Contact Card */}
              <div className="flex flex-col justify-center rounded-2xl bg-[#dc2626] p-7 text-white lg:col-span-4 lg:rounded-l-[3.5rem] lg:rounded-r-xl">
                <ul className="space-y-4 font-mono text-xs">
                  <li>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex items-center gap-3 transition hover:opacity-80"
                    >
                      <Mail className="h-4 w-4 shrink-0" />
                      <span className="break-all">{PROFILE.email}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 transition hover:opacity-80"
                    >
                      <GithubIcon className="h-4 w-4 shrink-0" />
                      <span>github.com/mzl-commits</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 transition hover:opacity-80"
                    >
                      <LinkedinIcon className="h-4 w-4 shrink-0" />
                      <span>linkedin.com/in/yuri-mamani</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={PROFILE.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 transition hover:opacity-80"
                    >
                      <Phone className="h-4 w-4 shrink-0" />
                      <span>{PROFILE.phoneDisplay}</span>
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 shrink-0" />
                    <span>{PROFILE.location}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-white/10 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 sm:flex-row sm:px-8">
          <p>© 2026 {PROFILE.name}</p>
          <p>{t.footer.center}</p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-zinc-300 transition hover:text-white"
          >
            <span>{t.footer.backToTop}</span>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#dc2626] text-white">
              <ArrowUp className="h-3 w-3" />
            </span>
          </a>
        </div>
      </footer>
    </div>
  );
}
