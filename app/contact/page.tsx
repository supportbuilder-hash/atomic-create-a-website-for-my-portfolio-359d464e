"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Mail, Activity, Briefcase as Linkedin, User, Check, AlertCircle, ArrowRight, Clock, MapPin } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

type FormState = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const EMAIL_ADDRESS = "samman.urooj@example.com";
const PHONE_NUMBER = "+1 (555) 214-7890";
const LINKEDIN_URL = "https://linkedin.com/in/sammanurooj";
const LINKEDIN_DISPLAY = "linkedin.com/in/sammanurooj";

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export default function ContactPage() {
  const t = useTranslations();

  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = t("contact.form.errorRequired");
    if (!form.email.trim()) next.email = t("contact.form.errorRequired");
    else if (!isValidEmail(form.email)) next.email = t("contact.form.errorEmail");
    if (!form.message.trim()) next.message = t("contact.form.errorRequired");
    else if (form.message.trim().length < 10) next.message = t("contact.form.errorMessageMin");
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    setSubmitting(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({ name: "", email: "", message: "" });
    setErrors({});
    setSubmitted(false);
  };

  const contactDetails: {
    icon: typeof Mail;
    label: string;
    value: string;
    href?: string;
  }[] = [
    { icon: Mail, label: t("contact.info.emailLabel"), value: t("contact.info.emailValue"), href: `mailto:${EMAIL_ADDRESS}` },
    { icon: Activity, label: t("contact.info.phoneLabel"), value: t("contact.info.phoneValue"), href: `tel:${PHONE_NUMBER.replace(/[^+\d]/g, "")}` },
    { icon: Linkedin, label: t("contact.info.linkedinLabel"), value: t("contact.info.linkedinValue"), href: LINKEDIN_URL },
    { icon: MapPin, label: t("contact.info.locationLabel"), value: t("contact.info.locationValue") },
    { icon: Clock, label: t("contact.info.availabilityLabel"), value: t("contact.info.availabilityValue") },
  ];

  const quickConnect: { icon: typeof Mail; label: string; href: string }[] = [
    { icon: Linkedin, label: t("contact.social.linkedin"), href: LINKEDIN_URL },
    { icon: Mail, label: t("contact.social.email"), href: `mailto:${EMAIL_ADDRESS}` },
    { icon: Activity, label: t("contact.social.phone"), href: `tel:${PHONE_NUMBER.replace(/[^+\d]/g, "")}` },
  ];

  return (
    <main className="bg-background text-foreground">
      {/* Hero */}
      <Reveal>
        <section className="relative overflow-hidden bg-mesh py-24 md:py-32">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <span className="inline-flex items-center rounded-full border border-border bg-background/60 px-4 py-1.5 text-sm font-medium text-muted-foreground backdrop-blur">
              {t("contact.hero.eyebrow")}
            </span>
            <h1 className="mt-6 text-balance font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
              <span className="text-gradient">{t("contact.hero.title")}</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              {t("contact.hero.subtitle")}
            </p>
          </div>
        </section>
      </Reveal>

      {/* Contact form + contact info */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-12">
          {/* Form */}
          <Reveal className="lg:col-span-3">
            <div className="surface-elevated rounded-2xl border border-border bg-card p-6 shadow-glow sm:p-10">
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">
                {t("contact.form.eyebrow")}
              </span>
              <h2 className="mt-3 text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                {t("contact.form.title")}
              </h2>
              <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
                {t("contact.form.subtitle")}
              </p>

              {submitted ? (
                <div className="mt-10 flex flex-col items-start gap-4 rounded-xl border border-border bg-accent/40 p-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold">{t("contact.form.successTitle")}</p>
                    <p className="mt-1 text-pretty leading-relaxed text-muted-foreground">
                      {t("contact.form.successBody")}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium transition hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {t("contact.form.sendAnother")}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium">
                      {t("contact.form.nameLabel")}
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                      <input
                        id="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange("name")}
                        placeholder={t("contact.form.namePlaceholder")}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className={cn(
                          "w-full rounded-lg border bg-background py-2.5 pl-10 pr-4 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring",
                          errors.name ? "border-destructive" : "border-border"
                        )}
                      />
                    </div>
                    {errors.name && (
                      <p id="name-error" className="mt-1.5 text-sm text-destructive">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium">
                      {t("contact.form.emailLabel")}
                    </label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange("email")}
                        placeholder={t("contact.form.emailPlaceholder")}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className={cn(
                          "w-full rounded-lg border bg-background py-2.5 pl-10 pr-4 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring",
                          errors.email ? "border-destructive" : "border-border"
                        )}
                      />
                    </div>
                    {errors.email && (
                      <p id="email-error" className="mt-1.5 text-sm text-destructive">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-2 block text-sm font-medium">
                      {t("contact.form.messageLabel")}
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange("message")}
                      placeholder={t("contact.form.messagePlaceholder")}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      className={cn(
                        "w-full resize-none rounded-lg border bg-background px-4 py-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring",
                        errors.message ? "border-destructive" : "border-border"
                      )}
                    />
                    {errors.message && (
                      <p id="message-error" className="mt-1.5 flex items-center gap-1.5 text-sm text-destructive">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-auto"
                  >
                    {submitting ? t("contact.form.submitting") : t("contact.form.submit")}
                    {!submitting && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Contact info */}
          <Reveal className="lg:col-span-2" delay={0.08}>
            <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 sm:p-8">
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">
                {t("contact.info.eyebrow")}
              </span>
              <h2 className="mt-3 text-balance font-display text-2xl font-semibold tracking-tight">
                {t("contact.info.title")}
              </h2>
              <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
                {t("contact.info.subtitle")}
              </p>

              <ul className="mt-8 space-y-5">
                {contactDetails.map((detail) => {
                  const Icon = detail.icon;
                  const content = (
                    <div className="flex items-start gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm text-muted-foreground">{detail.label}</p>
                        <p className="truncate font-medium">{detail.value}</p>
                      </div>
                    </div>
                  );
                  return (
                    <li key={detail.label}>
                      {detail.href ? (
                        <Link
                          href={detail.href}
                          target={detail.href.startsWith("http") ? "_blank" : undefined}
                          rel={detail.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="block rounded-xl p-2 -m-2 transition hover:bg-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {content}
                        </Link>
                      ) : (
                        content
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Social / quick connect */}
      <Reveal>
        <section className="border-t border-border bg-accent/30 py-20 md:py-24">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <span className="text-sm font-semibold uppercase tracking-wide text-primary">
              {t("contact.social.eyebrow")}
            </span>
            <h2 className="mt-3 text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {t("contact.social.title")}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-pretty leading-relaxed text-muted-foreground">
              {t("contact.social.subtitle")}
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              {quickConnect.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="glass inline-flex items-center gap-2.5 rounded-full border border-border/60 px-6 py-3 text-sm font-medium shadow-glow transition hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}