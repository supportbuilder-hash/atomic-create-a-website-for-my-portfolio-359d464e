"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { Sparkles, Terminal, GitBranch, Layout, Activity, Mail, Briefcase as Linkedin, Download, ArrowRight, Check, FileText } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";
import { cn } from "@/lib/utils";

const LINKEDIN_URL = "https://linkedin.com/in/sammanurooj";
const EMAIL_ADDRESS = "samman.urooj@example.com";

type SkillCategory = { name: string; description: string; skills: string[] };
type FeaturedProject = { title: string; description: string; tags: string[]; image: string; href: string };

const SKILL_ICONS = [Sparkles, Terminal, GitBranch, Layout, Activity];

const heroWordVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut", delay: 0.1 + i * 0.06 },
  }),
};

export default function HomePage() {
  const t = useTranslations();

  const highlightBadges = Array.isArray(t.raw("home.hero.badges"))
    ? (t.raw("home.hero.badges") as string[])
    : [];

  const aboutHighlights = Array.isArray(t.raw("home.about.highlights"))
    ? (t.raw("home.about.highlights") as string[])
    : [];

  const skillCategories = Array.isArray(t.raw("home.skills.categories"))
    ? (t.raw("home.skills.categories") as SkillCategory[])
    : [];

  const featuredProjects = Array.isArray(t.raw("home.projects.items"))
    ? (t.raw("home.projects.items") as FeaturedProject[])
    : [];

  const heroTitleWords = t("home.hero.title").split(" ");

  return (
    <main className="bg-background text-foreground">
      {/* HERO */}
      <Reveal>
        <section id="home" className="relative overflow-hidden bg-mesh">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-24 md:py-32 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-foreground/80">
                <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
                {t("home.hero.eyebrow")}
              </span>

              <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
                {heroTitleWords.map((word, i) => (
                  <motion.span
                    key={i}
                    custom={i}
                    variants={heroWordVariants}
                    initial="hidden"
                    animate="visible"
                    className={cn(
                      "mr-3 inline-block",
                      i === heroTitleWords.length - 1 && "text-gradient"
                    )}
                  >
                    {word}
                  </motion.span>
                ))}
              </h1>

              <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
                {t("home.hero.subtitle")}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {highlightBadges.map((badge, i) => (
                  <span
                    key={i}
                    className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-brand px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5 motion-reduce:transition-none"
                >
                  {t("home.hero.primaryCta")}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {t("home.hero.resumeCta")}
                </Link>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("home.hero.linkedinAria")}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-card text-foreground transition hover:-translate-y-0.5 hover:text-primary motion-reduce:transition-none"
                >
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <motion.div
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              className="glass-strong relative mx-auto w-full max-w-sm rounded-2xl p-3 shadow-glow motion-safe:animate-float"
            >
              <div className="overflow-hidden rounded-xl">
                <Image
                  src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/d9578b62a42a49c78d349b3891d1c3d6.jpg"
                  alt={t("home.hero.imageAlt")}
                  width={480}
                  height={560}
                  className="h-full w-full object-cover"
                  priority
                />
              </div>
              <div className="mt-4 space-y-2 px-2 pb-2">
                <p className="text-sm font-semibold">{t("home.hero.cardName")}</p>
                <p className="text-xs text-muted-foreground">{t("home.hero.cardRole")}</p>
              </div>
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* ABOUT */}
      <Reveal>
        <section id="about" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="order-2 overflow-hidden rounded-2xl ring-1 ring-border lg:order-1">
              <Image
                src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/0aab60a716fe4f0886d7f3b61af19b6b.jpg"
                alt={t("home.about.imageAlt")}
                width={600}
                height={700}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">
                {t("home.about.eyebrow")}
              </span>
              <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-4xl">
                {t("home.about.title")}
              </h2>
              <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
                {t("home.about.body")}
              </p>
              <ul className="mt-6 space-y-3">
                {aboutHighlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-foreground/90">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3"
              >
                {t("home.about.cta")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </Reveal>

      {/* SKILLS */}
      <Reveal>
        <section id="skills" className="bg-card/40 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">
                {t("home.skills.eyebrow")}
              </span>
              <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-4xl">
                {t("home.skills.title")}
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                {t("home.skills.subtitle")}
              </p>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {skillCategories.map((category, i) => {
                const Icon = SKILL_ICONS[i % SKILL_ICONS.length] ?? Sparkles;
                return (
                  <motion.div
                    key={category.name}
                    variants={fadeInUp}
                    className="glass rounded-2xl p-6 transition hover:-translate-y-1"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold">{category.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{category.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground"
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

      {/* PROJECTS */}
      <Reveal>
        <section id="projects" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wide text-primary">
              {t("home.projects.eyebrow")}
            </span>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-4xl">
              {t("home.projects.title")}
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              {t("home.projects.subtitle")}
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {featuredProjects.map((project) => (
              <motion.div
                key={project.title}
                variants={fadeInUp}
                className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={480}
                    height={320}
                    className="h-48 w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold">{project.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={project.href}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3"
                  >
                    {t("home.projects.viewCta")}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-12 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-brand px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5"
            >
              {t("home.projects.allCta")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </Reveal>

      {/* CONTACT */}
      <Reveal>
        <section id="contact" className="bg-card/40 py-20 md:py-28">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <span className="text-sm font-semibold uppercase tracking-wide text-primary">
              {t("home.contact.eyebrow")}
            </span>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-4xl">
              {t("home.contact.title")}
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              {t("home.contact.subtitle")}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-brand px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {t("home.contact.emailCta")}
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition hover:-translate-y-0.5"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                {t("home.contact.linkedinCta")}
              </a>
              <Link
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition hover:-translate-y-0.5"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                {t("home.contact.resumeCta")}
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}
