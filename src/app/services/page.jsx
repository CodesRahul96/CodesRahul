import React from "react";
import Link from "next/link";
import ContactStrip from "../../components/ContactStrip";

export const metadata = {
  title: "Services — Full Stack, Android, Technical SEO, DevOps CI/CD & Digital Marketing",
  description:
    "Full stack Next.js and MERN web development, native Kotlin Android apps, Technical SEO/AEO/GEO, digital marketing analytics, DevOps CI/CD pipelines, and technical blogging.",
  alternates: {
    canonical: "https://www.codesrahul.in/services",
  },
  openGraph: {
    title: "Services — Full Stack, Android, Technical SEO & DevOps CI/CD | CodesRahul",
    description:
      "Production engineering across Next.js, Kotlin Android, Technical SEO/AEO/GEO, GA4/GTM digital marketing, and GitHub Actions/Docker CI/CD.",
    url: "https://www.codesrahul.in/services",
  },
};

const services = [
  {
    num: "01",
    slug: "Full-Stack Web Platforms",
    title: "Full-stack web platforms",
    summary:
      "End-to-end web applications built with Next.js App Router, React, Node.js, Express, MongoDB, and PostgreSQL—designed for speed, clean state management, and maintainability.",
    deliverables: [
      "Next.js SSR / App Router architecture",
      "REST & WebSocket (Socket.IO) APIs",
      "JWT, Google OAuth & RBAC auth",
      "Payment gateway & webhook flows",
      "Admin dashboards & CSV/PDF exports",
      "Automated Vitest / Jest unit tests",
    ],
    fit: "Good fit when you need a custom SaaS dashboard, e-commerce storefront, or internal operations portal shipped cleanly from scratch.",
  },
  {
    num: "02",
    slug: "Native Android Development",
    title: "Native Android & KMP apps",
    summary:
      "Responsive, offline-capable Android and cross-platform desktop apps engineered in Kotlin with Jetpack Compose, Room persistence, and hardware-accelerated media engines.",
    deliverables: [
      "Kotlin & Jetpack Compose Material 3 UI",
      "Compose Multiplatform (Android + Desktop)",
      "Offline Room DB + Supabase cloud sync",
      "libmpv / ExoPlayer video pipelines",
      "Clean MVVM & Hilt dependency injection",
      "Play Store release & APK packaging",
    ],
    fit: "Good fit when you want native Android performance, smooth gesture UI, or shared Kotlin business logic across Android and desktop.",
  },
  {
    num: "03",
    slug: "Digital Marketing & SEO/AEO",
    title: "Technical SEO, AEO, GEO & Digital Marketing",
    summary:
      "Crawl architecture audits, Schema.org JSON-LD, AI answer-engine indexing (llms.txt), Core Web Vitals tuning (95+ score), and GA4/GTM conversion tracking to drive measurable organic growth.",
    deliverables: [
      "Schema.org JSON-LD (Person, Product, FAQ)",
      "AEO & GEO optimization (llms.txt, AI bots)",
      "Core Web Vitals tuning (LCP < 1.5s, CLS < 0.05)",
      "GA4, Google Tag Manager & Search Console",
      "Dynamic XML sitemaps, canonicals & robots.txt",
      "Shopify Liquid fixes & Merchant product feeds",
    ],
    fit: "Good fit when your Next.js, React, or Shopify site needs stronger Google rankings, AI search visibility, or accurate conversion attribution.",
  },
  {
    num: "04",
    slug: "DevOps & CI/CD Automation",
    title: "DevOps, Cloud & CI/CD Automation",
    summary:
      "Automated build, lint, test, and zero-downtime deployment pipelines using GitHub Actions, Docker, Linux servers, Nginx, and Cloudflare edge security.",
    deliverables: [
      "GitHub Actions CI/CD build & deploy workflows",
      "Dockerfiles & multi-container compose setups",
      "Linux VPS, Nginx reverse proxy & SSL/TLS",
      "Cloudflare DNS, CDN caching, HSTS & CSP",
      "Vercel, Netlify & Neon/Supabase provisioning",
      "Environment secrets & automated backups",
    ],
    fit: "Good fit when you want reliable, repeatable deployments, faster release cycles, and hardened production infrastructure.",
  },
  {
    num: "05",
    slug: "Technical Writing / Collaboration",
    title: "Technical Blogging & Developer Content",
    summary:
      "Clear, code-backed engineering articles, system architecture breakdowns, and developer documentation—published regularly on Blogsify.",
    deliverables: [
      "Deep-dive Next.js, MERN & Kotlin tutorials",
      "SEO-structured technical documentation",
      "Architecture decision records & API guides",
      "Production post-mortems & benchmarks",
    ],
    fit: "Good fit for developer-focused products that need credible, non-generic technical content written by an active engineer.",
  },
];

const processSteps = [
  {
    num: "01",
    title: "Scope & architecture",
    desc: "Clarify requirements, data models, milestones, and target delivery dates before writing code.",
  },
  {
    num: "02",
    title: "Iterative sprints",
    desc: "Build in clean, testable increments with staging preview URLs so you can verify every feature early.",
  },
  {
    num: "03",
    title: "Testing & hardening",
    desc: "Verify edge cases, responsive breakpoints, light/dark contrast, security headers, and Core Web Vitals.",
  },
  {
    num: "04",
    title: "Clean handoff",
    desc: "Deliver documented source code, clean Git history, environment templates, and zero-downtime deployment.",
  },
];

export default function ServicesPage() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="border-b border-edge">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
          <p className="text-sm text-mist">Services</p>
          <h1 className="mt-4 max-w-[18ch] font-serif text-[clamp(2.6rem,6vw,4.5rem)] font-semibold leading-[1.08] text-chalk">
            Focused engineering for web, mobile, and search.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist md:text-lg">
            Available for full-time software engineering roles as well as scoped freelance builds and technical audits.
          </p>
        </div>
      </section>

      {/* Service Rows */}
      <section className="border-b border-edge">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          {services.map((srv) => (
            <article
              key={srv.num}
              className="grid gap-6 border-t border-edge first:border-t-0 py-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:py-14"
            >
              <div className="space-y-4">
                <span className="font-serif text-sm tabular-nums text-mist">{srv.num}</span>
                <h2 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.12] text-chalk">
                  {srv.title}
                </h2>
                <p className="max-w-lg text-sm leading-relaxed text-mist">{srv.summary}</p>
                <div className="pt-2">
                  <Link
                    href={`/contact?service=${encodeURIComponent(srv.slug)}`}
                    className="text-sm text-chalk underline underline-offset-4 transition-colors hover:text-acidText"
                  >
                    Discuss this service →
                  </Link>
                </div>
              </div>

              <div>
                <ul className="grid gap-3 text-sm text-mist sm:grid-cols-2">
                  {srv.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-acid" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 border-l border-acid/60 pl-4 text-sm leading-relaxed text-mist">
                  {srv.fit}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* How the Work Runs */}
      <section className="bg-panel">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
          <div className="border-b border-edge pb-6">
            <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.1] text-chalk">
              How the work runs.
            </h2>
          </div>

          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div key={step.num} className="border-t border-edge pt-5 space-y-2">
                <span className="font-serif text-sm tabular-nums text-mist">{step.num}</span>
                <h3 className="font-serif text-xl font-semibold text-chalk">{step.title}</h3>
                <p className="text-sm leading-relaxed text-mist">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactStrip />
    </div>
  );
}
