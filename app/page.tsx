"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Activity, Lock, Layout, GitBranch, Sparkles, Clock, User, Settings, ChevronDown, Check, Mail, AlertCircle, ArrowRight, Star } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

type StatItem = { value: string; label: string };
type FeatureItem = { title: string; description: string };
type StepItem = { title: string; description: string };
type TestimonialItem = { quote: string; name: string; role: string };
type PricingPlan = {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  ctaLabel: string;
  badge?: string;
  highlighted?: boolean;
};
type FaqItem = { question: string; answer: string };

const FEATURE_ICONS = [Activity, Lock, Layout, GitBranch, Sparkles, Clock];
const STEP_ICONS = [User, Settings, Activity];
const CHART_BARS = [38, 52, 44, 68, 60, 80, 72];
const TESTIMONIAL_AVATARS = [
  "/images/startup-founder-headshot-woman.jpg",
  "/images/product-manager-headshot-man.jpg",
  "/images/marketing-director-headshot-woman.jpg",
];

export default function HomePage() {
  const t = useTranslations();

  const heroStats = (Array.isArray(t.raw("home.hero.stats")) ? t.raw("home.hero.stats") : []) as StatItem[];
  const features = (Array.isArray(t.raw("home.features.items")) ? t.raw("home.features.items") : []) as FeatureItem[];
  const steps = (Array.isArray(t.raw("home.how.steps")) ? t.raw("home.how.steps") : []) as StepItem[];
  const testimonials = (Array.isArray(t.raw("home.testimonials.items")) ? t.raw("home.testimonials.items") : []) as TestimonialItem[];
  const plans = (Array.isArray(t.raw("home.pricing.plans")) ? t.raw("home.pricing.plans") : []) as PricingPlan[];
  const faqItems = (Array.isArray(t.raw("home.faq.items")) ? t.raw("home.faq.items") : []) as FaqItem[];

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setStatus("error");
      return;
    }
    setStatus("success");
  }

  return (
    <main className="overflow-x-hidden">
      {/* HERO */}
      <Reveal>
        <section className="relative bg-mesh px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-muted-foreground">
                <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
                {t("home.hero.eyebrow")}
              </span>
              <h1 className="mt-6 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                <span className="text-gradient">{t("home.hero.title")}</span>
              </h1>
              <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
                {t("home.hero.subtitle")}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {t("home.hero.primaryCta")}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#features"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {t("home.hero.secondaryCta")}
                </a>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">{t("home.cta.disclaimer")}</p>
            </div>

            <div className="relative">
              <div className="glass-strong surface-elevated motion-safe:animate-float rounded-2xl p-6 shadow-glow">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div>
                    <p className="text-sm font-semibold">{t("home.hero.mockupTitle")}</p>
                    <p className="text-xs text-muted-foreground">{t("home.hero.mockupSubtitle")}</p>
                  </div>
                  <span className="h-2.5 w-2.5 rounded-full bg-primary" aria-hidden="true" />
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {heroStats.map((stat, i) => (
                    <div key={i} className="rounded-xl border border-border bg-card p-3">
                      <p className="text-lg font-bold text-foreground">{stat.value}</p>
                      <p className="mt-1 text-[11px] leading-snug text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex h-28 items-end gap-2 rounded-xl border border-border bg-card p-4">
                  {CHART_BARS.map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-md bg-gradient-brand"
                      style={{ height: `${h}%` }}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* FEATURES */}
      <section id="features" className="px-4 py-24 sm:px-6 md:py-32 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">
                {t("home.features.eyebrow")}
              </span>
              <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
                {t("home.features.title")}
              </h2>
              <p className="mt-4 text-pretty text-muted-foreground">{t("home.features.subtitle")}</p>
            </div>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => {
              const Icon = FEATURE_ICONS[i] ?? Sparkles;
              return (
                <Reveal key={feature.title} delay={i * 0.07}>
                  <div className="surface-elevated h-full rounded-2xl border border-border bg-card p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-lg font-semibold">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="bg-muted/40 px-4 py-24 sm:px-6 md:py-32 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-border shadow-glow">
              <img
                src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/eff5c0c402594067b89e6825d510e600.png"
                alt="Team collaborating around a laptop showing a product dashboard"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">
                {t("home.how.eyebrow")}
              </span>
              <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
                {t("home.how.title")}
              </h2>
              <p className="mt-4 text-pretty text-muted-foreground">{t("home.how.subtitle")}</p>
            </Reveal>
            <ol className="mt-10 space-y-6">
              {steps.map((step, i) => {
                const Icon = STEP_ICONS[i] ?? Settings;
                return (
                  <Reveal key={step.title} delay={i * 0.08}>
                    <li className="flex gap-4">
                      <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-glow">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground">
                          {String(i + 1).padStart(2, "0")}
                        </p>
                        <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                      </div>
                    </li>
                  </Reveal>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="px-4 py-24 sm:px-6 md:py-32 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">
                {t("home.testimonials.eyebrow")}
              </span>
              <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
                {t("home.testimonials.title")}
              </h2>
              <p className="mt-4 text-pretty text-muted-foreground">{t("home.testimonials.subtitle")}</p>
            </div>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((item, i) => (
              <Reveal key={item.name} delay={i * 0.08}>
                <figure
                  className={cn(
                    "surface-elevated flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none",
                    i === 1 && "md:translate-y-4",
                  )}
                >
                  <div className="flex gap-0.5 text-primary" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star key={s} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <img
                      src={TESTIMONIAL_AVATARS[i] ?? TESTIMONIAL_AVATARS[0]}
                      alt={`Portrait of ${item.name}`}
                      className="h-10 w-10 rounded-full object-cover ring-1 ring-border"
                    />
                    <div>
                      <p className="text-sm font-semibold">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.role}</p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="relative bg-mesh px-4 py-24 sm:px-6 md:py-32 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">
                {t("home.pricing.eyebrow")}
              </span>
              <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
                {t("home.pricing.title")}
              </h2>
              <p className="mt-4 text-pretty text-muted-foreground">{t("home.pricing.subtitle")}</p>
            </div>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {plans.map((plan, i) => (
              <Reveal key={plan.name} delay={i * 0.08}>
                <div
                  className={cn(
                    "glass-strong relative flex h-full flex-col rounded-2xl p-7 transition-all duration-300 ease-out",
                    plan.highlighted
                      ? "ring-2 ring-primary shadow-glow lg:-translate-y-3"
                      : "border border-border hover:-translate-y-1 hover:shadow-lg",
                  )}
                >
                  {plan.badge && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-glow">
                      {plan.badge}
                    </span>
                  )}
                  <h3 className="text-lg font-semibold">{plan.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="text-4xl font-bold tracking-tight">{plan.price}</span>
                    {plan.period && <span className="text-sm text-muted-foreground">{plan.period}</span>}
                  </div>
                  <ul className="mt-6 flex-1 space-y-3">
                    {(Array.isArray(plan.features) ? plan.features : []).map((feature, fi) => (
                      <li key={fi} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className={cn(
                      "mt-8 inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-300 ease-out hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                      plan.highlighted
                        ? "bg-primary text-primary-foreground shadow-glow hover:shadow-lg"
                        : "border border-border bg-card text-foreground hover:shadow-lg",
                    )}
                  >
                    {plan.ctaLabel}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="px-4 py-24 sm:px-6 md:py-32 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="text-center">
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">
                {t("home.faq.eyebrow")}
              </span>
              <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
                {t("home.faq.title")}
              </h2>
              <p className="mt-4 text-pretty text-muted-foreground">{t("home.faq.subtitle")}</p>
            </div>
          </Reveal>
          <Reveal>
            <div className="mt-12 divide-y divide-border rounded-2xl border border-border bg-card">
              {faqItems.map((item, i) => {
                const isOpen = openFaq === i;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      <span className="text-sm font-semibold sm:text-base">{item.question}</span>
                      <ChevronDown
                        className={cn("h-5 w-5 flex-shrink-0 text-muted-foreground transition-transform duration-300", isOpen && "rotate-180 text-primary")}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div id={`faq-panel-${i}`} className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="contact" className="px-4 py-24 sm:px-6 md:py-32 lg:px-8">
        <Reveal>
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl bg-gradient-brand px-6 py-14 text-center shadow-glow sm:px-14">
            <h2 className="text-balance text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
              {t("home.cta.title")}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-primary-foreground/80">{t("home.cta.subtitle")}</p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="cta-email" className="sr-only">
                {t("home.cta.emailLabel")}
              </label>
              <div className="relative flex-1">
                <Mail
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  id="cta-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder={t("home.cta.emailPlaceholder")}
                  aria-invalid={status === "error"}
                  aria-describedby="cta-email-message"
                  className="w-full rounded-lg border border-border bg-card py-3 pl-10 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-card px-6 py-3 text-sm font-semibold text-foreground shadow-glow transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {t("home.cta.submitLabel")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            <div id="cta-email-message" aria-live="polite" className="mt-3 min-h-[1.25rem] text-sm">
              {status === "error" && (
                <span className="inline-flex items-center justify-center gap-1.5 text-primary-foreground">
                  <AlertCircle className="h-4 w-4" aria-hidden="true" />
                  {t("home.cta.invalidEmailMessage")}
                </span>
              )}
              {status === "success" && (
                <span className="inline-flex items-center justify-center gap-1.5 text-primary-foreground">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  {t("home.cta.successMessage")}
                </span>
              )}
            </div>

            <p className="mt-4 text-xs text-primary-foreground/70">{t("home.cta.disclaimer")}</p>
          </div>
        </Reveal>
      </section>
    </main>
  );
}