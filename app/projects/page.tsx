"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { motion, type Variants } from "framer-motion";
import { Bot, Brain, Mic, Cpu, Code2, Database, Users, ShoppingBag, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { staggerContainer, fadeInUp } from "@/lib/motion";
import { cn } from "@/lib/utils";

type AIProject = {
  title: string;
  description: string;
  tags: string[];
  impact: string;
};

type FullStackProject = {
  title: string;
  description: string;
  tags: string[];
  image: string;
  alt: string;
};

const AI_ICONS = [Brain, Bot, Mic, Cpu];
const FULLSTACK_ICONS = [Database, Users, ShoppingBag, Code2];

type FilterKey = "all" | "ai" | "fullstack";

const cardHover: Variants = {
  rest: { y: 0 },
  hover: { y: -6, transition: { duration: 0.3, ease: "easeOut" } },
};

export default function ProjectsPage() {
  const t = useTranslations();
  const [filter, setFilter] = useState<FilterKey>("all");

  const aiProjects = (Array.isArray(t.raw("projects.ai.items")) ? t.raw("projects.ai.items") : []) as AIProject[];
  const fullStackProjects = (
    Array.isArray(t.raw("projects.fullstack.items")) ? t.raw("projects.fullstack.items") : []
  ) as FullStackProject[];

  const filters: { key: FilterKey; label: string }[] = useMemo(
    () => [
      { key: "all", label: t("projects.filters.all") },
      { key: "ai", label: t("projects.filters.ai") },
      { key: "fullstack", label: t("projects.filters.fullstack") },
    ],
    [t],
  );

  const showAi = filter !== "fullstack";
  const showFullStack = filter !== "ai";

  return (
    <main>
      {/* Hero */}
      <Reveal>
        <section className="relative overflow-hidden bg-mesh py-24 md:py-32">
          <div className="mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {t("projects.hero.eyebrow")}
            </span>
            <h1 className="text-balance font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              <span className="text-gradient">{t("projects.hero.title")}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              {t("projects.hero.subtitle")}
            </p>
          </div>
        </section>
      </Reveal>

      {/* Filters */}
      <Reveal>
        <section className="border-b border-border bg-background py-10">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-3 px-6">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={cn(
                  "rounded-full border px-5 py-2 text-sm font-medium transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  filter === f.key
                    ? "border-primary bg-primary text-primary-foreground shadow-glow"
                    : "border-border bg-card text-muted-foreground hover:-translate-y-0.5 hover:text-foreground",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </section>
      </Reveal>

      {/* AI Projects */}
      {showAi && (
        <Reveal>
          <section id="ai-projects" className="relative overflow-hidden bg-mesh py-24 md:py-32">
            <div className="mx-auto max-w-6xl px-6">
              <div className="mx-auto max-w-2xl text-center">
                <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                  {t("projects.ai.eyebrow")}
                </span>
                <h2 className="mt-4 text-balance font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  {t("projects.ai.title")}
                </h2>
                <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                  {t("projects.ai.subtitle")}
                </p>
              </div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2"
              >
                {aiProjects.map((project, i) => {
                  const Icon = AI_ICONS[i % AI_ICONS.length] ?? Brain;
                  return (
                    <motion.div
                      key={project.title}
                      variants={fadeInUp}
                      initial="rest"
                      whileHover="hover"
                      className={cn(
                        "group relative rounded-2xl border border-border p-7",
                        "glass shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.12)]",
                      )}
                    >
                      <motion.div variants={cardHover} className="flex h-full flex-col">
                        <div className="flex items-start justify-between gap-4">
                          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <Icon className="h-6 w-6" aria-hidden="true" />
                          </span>
                          <span className="rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground">
                            {project.impact}
                          </span>
                        </div>
                        <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-foreground">
                          {project.title}
                        </h3>
                        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                          {project.description}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {(project.tags ?? []).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium text-foreground/80"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </section>
        </Reveal>
      )}

      {/* Full Stack Projects - alternating split */}
      {showFullStack && (
        <Reveal>
          <section id="fullstack-projects" className="bg-background py-24 md:py-32">
            <div className="mx-auto max-w-6xl px-6">
              <div className="mx-auto max-w-2xl text-center">
                <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                  {t("projects.fullstack.eyebrow")}
                </span>
                <h2 className="mt-4 text-balance font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  {t("projects.fullstack.title")}
                </h2>
                <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                  {t("projects.fullstack.subtitle")}
                </p>
              </div>

              <div className="mt-16 flex flex-col gap-20">
                {fullStackProjects.map((project, i) => {
                  const Icon = FULLSTACK_ICONS[i % FULLSTACK_ICONS.length] ?? Code2;
                  const reversed = i % 2 === 1;
                  return (
                    <Reveal key={project.title} delay={i * 0.06}>
                      <div
                        className={cn(
                          "grid grid-cols-1 items-center gap-10 md:grid-cols-2",
                          reversed && "md:[&>*:first-child]:order-2",
                        )}
                      >
                        <div className="overflow-hidden rounded-2xl border border-border shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.12)]">
                          <img
                            src={project.image}
                            alt={project.alt}
                            className="h-full w-full object-cover aspect-[4/3]"
                          />
                        </div>
                        <div>
                          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-foreground">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-foreground">
                            {project.title}
                          </h3>
                          <p className="mt-4 leading-relaxed text-muted-foreground">
                            {project.description}
                          </p>
                          <div className="mt-5 flex flex-wrap gap-2">
                            {(project.tags ?? []).map((tag) => (
                              <span
                                key={tag}
                                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground/80"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>
        </Reveal>
      )}

      {/* CTA */}
      <Reveal>
        <section className="relative overflow-hidden bg-gradient-brand py-20 md:py-28">
          <div className="mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
            <h2 className="text-balance font-display text-3xl font-semibold tracking-tight text-primary-foreground sm:text-4xl">
              {t("projects.cta.title")}
            </h2>
            <p className="mt-4 max-w-xl text-pretty leading-relaxed text-primary-foreground/80">
              {t("projects.cta.subtitle")}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground shadow-glow transition-all duration-300 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {t("projects.cta.primaryLabel")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-primary-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {t("projects.cta.secondaryLabel")}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}