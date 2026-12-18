"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Sparkles, Activity, Terminal, FileCode, GitBranch, Clock, FileText, Star, Download, Check } from 'lucide-react';
import Reveal from "@/components/Reveal";
import { staggerContainer, fadeInUp } from "@/lib/motion";
import { cn } from "@/lib/utils";

type SkillCategory = { category: string; skills: string[] };
type ExperienceItem = { role: string; company: string; period: string; description: string };
type DegreeItem = { degree: string; institution: string; year: string; detail: string };
type CertificationItem = { name: string; issuer: string; year: string };
type RecognitionItem = { title: string; issuer: string; year: string };

const CATEGORY_ICONS = [Sparkles, Activity, Terminal, FileCode, GitBranch];

export default function AboutPage() {
  const t = useTranslations();

  const skillCategories = (
    Array.isArray(t.raw("about.skills.categories")) ? t.raw("about.skills.categories") : []
  ) as SkillCategory[];

  const experienceItems = (
    Array.isArray(t.raw("about.experience.items")) ? t.raw("about.experience.items") : []
  ) as ExperienceItem[];

  const degrees = (
    Array.isArray(t.raw("about.education.degrees")) ? t.raw("about.education.degrees") : []
  ) as DegreeItem[];

  const certifications = (
    Array.isArray(t.raw("about.education.certifications")) ? t.raw("about.education.certifications") : []
  ) as CertificationItem[];

  const recognition = (
    Array.isArray(t.raw("about.education.recognition")) ? t.raw("about.education.recognition") : []
  ) as RecognitionItem[];

  return (
    <main className="bg-background text-foreground">
      {/* Hero / intro */}
      <Reveal>
        <section className="relative overflow-hidden bg-mesh px-6 py-24 md:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-4 py-1.5 text-sm font-medium text-muted-foreground">
              <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
              {t("about.hero.eyebrow")}
            </span>
            <h1 className="mt-6 text-balance text-4xl font-display font-semibold tracking-tight md:text-6xl">
              <span className="text-gradient">{t("about.hero.title")}</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              {t("about.hero.subtitle")}
            </p>
          </div>
        </section>
      </Reveal>

      {/* Professional summary */}
      <Reveal>
        <section className="px-6 py-20 md:py-28">
          <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1fr_1.4fr] md:items-start">
            <div>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-primary">
                <FileText className="h-4 w-4" aria-hidden="true" />
                {t("about.summary.eyebrow")}
              </span>
              <h2 className="mt-3 text-3xl font-display font-semibold tracking-tight md:text-4xl">
                {t("about.summary.title")}
              </h2>
            </div>
            <div className="glass rounded-2xl border border-border p-8 shadow-glow">
              <p className="text-pretty leading-relaxed text-foreground/90">{t("about.summary.body")}</p>
              <p className="mt-4 text-pretty leading-relaxed text-foreground/90">{t("about.summary.body2")}</p>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Skills by category */}
      <Reveal>
        <section className="bg-muted/40 px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 text-sm font-medium text-primary">
                <Terminal className="h-4 w-4" aria-hidden="true" />
                {t("about.skills.eyebrow")}
              </span>
              <h2 className="mt-3 text-3xl font-display font-semibold tracking-tight md:text-4xl">
                {t("about.skills.title")}
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                {t("about.skills.subtitle")}
              </p>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className={cn(
                "mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2",
                skillCategories.length > 4 ? "lg:grid-cols-5" : "lg:grid-cols-4",
              )}
            >
              {skillCategories.map((cat, i) => {
                const Icon = CATEGORY_ICONS[i % CATEGORY_ICONS.length] ?? Sparkles;
                const spanWide = i === 0 || i === skillCategories.length - 1;
                return (
                  <motion.div
                    key={cat.category}
                    variants={fadeInUp}
                    className={cn(
                      "surface-elevated rounded-2xl border border-border bg-card p-6 transition-all duration-300 ease-out",
                      spanWide ? "sm:col-span-2 lg:col-span-1" : "",
                    )}
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-display font-semibold tracking-tight text-card-foreground">
                      {cat.category}
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {(cat.skills ?? []).map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* Experience timeline */}
      <Reveal>
        <section className="px-6 py-20 md:py-28">
          <div className="mx-auto max-w-4xl">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-sm font-medium text-primary">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {t("about.experience.eyebrow")}
              </span>
              <h2 className="mt-3 text-3xl font-display font-semibold tracking-tight md:text-4xl">
                {t("about.experience.title")}
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                {t("about.experience.subtitle")}
              </p>
            </div>

            <div className="relative mt-14 space-y-10 border-l border-border pl-8">
              {experienceItems.map((item, i) => (
                <div key={`${item.role}-${item.company}`} className="relative">
                  <span
                    className={cn(
                      "absolute -left-[2.56rem] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-background",
                      i === 0 ? "bg-primary shadow-glow" : "bg-muted-foreground/40",
                    )}
                    aria-hidden="true"
                  />
                  <div className="rounded-2xl border border-border bg-card p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.12)] transition-all duration-300 ease-out hover:-translate-y-1 motion-reduce:transition-none">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-display font-semibold tracking-tight text-card-foreground">
                        {item.role}
                      </h3>
                      <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-primary">{item.company}</p>
                    <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Education, certifications & recognition */}
      <Reveal>
        <section className="bg-muted/40 px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 text-sm font-medium text-primary">
                <Star className="h-4 w-4" aria-hidden="true" />
                {t("about.education.eyebrow")}
              </span>
              <h2 className="mt-3 text-3xl font-display font-semibold tracking-tight md:text-4xl">
                {t("about.education.title")}
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                {t("about.education.subtitle")}
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="glass-strong rounded-2xl border border-border p-7 lg:col-span-1">
                <h3 className="flex items-center gap-2 text-base font-display font-semibold tracking-tight text-card-foreground">
                  <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
                  {t("about.education.degreesLabel")}
                </h3>
                <div className="mt-5 space-y-5">
                  {degrees.map((d) => (
                    <div key={d.degree} className="border-t border-border pt-5 first:border-t-0 first:pt-0">
                      <p className="font-medium text-card-foreground">{d.degree}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{d.institution}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{d.year}</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-7 lg:col-span-1">
                <h3 className="flex items-center gap-2 text-base font-display font-semibold tracking-tight text-card-foreground">
                  <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                  {t("about.education.certificationsLabel")}
                </h3>
                <ul className="mt-5 space-y-4">
                  {certifications.map((cert) => (
                    <li key={cert.name} className="flex items-start gap-3">
                      <span className="mt-1 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-primary/10">
                        <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-medium text-card-foreground">{cert.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {cert.issuer} · {cert.year}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border bg-card p-7 lg:col-span-1">
                <h3 className="flex items-center gap-2 text-base font-display font-semibold tracking-tight text-card-foreground">
                  <Star className="h-4 w-4 text-primary" aria-hidden="true" />
                  {t("about.education.recognitionLabel")}
                </h3>
                <ul className="mt-5 space-y-4">
                  {recognition.map((rec) => (
                    <li key={rec.title} className="flex items-start gap-3">
                      <span className="mt-1 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-primary/10">
                        <Star className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-medium text-card-foreground">{rec.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {rec.issuer} · {rec.year}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Resume download */}
      <Reveal>
        <section className="px-6 py-20 md:py-28">
          <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl bg-gradient-brand px-8 py-14 text-center shadow-glow md:px-16">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/15 px-4 py-1.5 text-sm font-medium text-primary-foreground">
              <FileText className="h-4 w-4" aria-hidden="true" />
              {t("about.resume.eyebrow")}
            </span>
            <h2 className="mt-5 text-balance text-3xl font-display font-semibold tracking-tight text-primary-foreground md:text-4xl">
              {t("about.resume.title")}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-primary-foreground/85">
              {t("about.resume.subtitle")}
            </p>
            <a
              href="/samman-urooj-resume.pdf"
              download
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-background px-7 py-3 text-sm font-semibold text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.2)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {t("about.resume.buttonLabel")}
            </a>
            <p className="mt-4 text-xs text-primary-foreground/70">{t("about.resume.note")}</p>
          </div>
        </section>
      </Reveal>
    </main>
  );
}