import React from "react";
import Link from "next/link";
import Image from "next/image";
import projectsData from "../data/projects.json";
import ProjectCard from "../components/ProjectCard";
import ContactStrip from "../components/ContactStrip";
import heroPortrait from "../assets/rahul_hero_3d.png";
import { CV_LOCAL_PATH, CV_FILENAME } from "../constants";

const flagshipProjects = [
  {
    num: "01",
    title: "UdemyWala",
    badge: "Web",
    summary:
      "Discovery platform engineered for search performance and Core Web Vitals. Ranked #1 on Google Search using Next.js App Router, Schema.org microdata, dynamic sitemaps, and strict security headers.",
    stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Schema.org", "SWR"],
    live: "https://udemywala.xyz/",
    source: "https://github.com/CodesRahul96/UdemyWala.git",
  },
  {
    num: "02",
    title: "TaskFlow",
    badge: "Web",
    summary:
      "Collaborative Kanban workspace featuring real-time multi-user state sync via Socket.IO WebSockets, drag-and-drop workflow boards, Google OAuth, and role-based authorization.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Socket.IO", "JWT"],
    live: "https://taskflow.indevs.in/",
    source: "https://github.com/CodesRahul96/TaskFlow.git",
  },
  {
    num: "03",
    title: "Renewo",
    badge: "Android",
    summary:
      "Cross-platform subscription and personal budget manager built with Kotlin and Compose Multiplatform for Android and Desktop, backed by Room DB and Supabase sync.",
    stack: ["Kotlin", "Compose Multiplatform", "Supabase", "Room DB", "Android"],
    live: "https://github.com/CodesRahul96/Renewo_App/releases",
    source: "https://github.com/CodesRahul96/Renewo_App.git",
  },
  {
    num: "04",
    title: "OMEN Space for Linux",
    badge: "Desktop",
    summary:
      "Open-source Rust and GTK4 hardware control center and kernel driver integration for HP Omen and Victus laptops: custom fan curves, RGB lighting, GPU MUX switching, and thermal telemetry.",
    stack: ["Rust", "GTK4", "Linux ACPI / WMI", "Kernel Driver", "D-Bus"],
    live: "https://github.com/CodesRahul96/omen-space",
    source: "https://github.com/CodesRahul96/omen-space.git",
  },
];

const focusAreas = [
  {
    num: "01",
    title: "Full-stack web platforms",
    summary:
      "Designing end-to-end web systems with Next.js App Router, Express REST APIs, real-time Socket.IO synchronization, and relational or document databases.",
    points: [
      "Server-rendered React & Next.js",
      "PostgreSQL, MongoDB & Supabase",
      "JWT, OAuth & RBAC security",
      "Stripe / Razorpay webhook flows",
    ],
  },
  {
    num: "02",
    title: "Native Android development",
    summary:
      "Building fast, hardware-accelerated Android and cross-platform apps in Kotlin with Jetpack Compose, MVVM architecture, and C++ media engines.",
    points: [
      "Kotlin & Jetpack Compose",
      "Compose Multiplatform (KMP)",
      "libmpv & ExoPlayer playback",
      "Offline-first Room persistence",
    ],
  },
  {
    num: "03",
    title: "Technical SEO, AEO & digital marketing",
    summary:
      "Auditing crawl architecture, Schema.org JSON-LD, Core Web Vitals, AI answer-engine indexing (AEO/GEO), and GA4/GTM conversion tracking so products rank organically and convert.",
    points: [
      "Schema.org JSON-LD & llms.txt",
      "Core Web Vitals (LCP, INP, CLS)",
      "GA4, GTM & Search Console",
      "Merchant feeds & growth funnels",
    ],
  },
  {
    num: "04",
    title: "DevOps, CI/CD & technical blogging",
    summary:
      "Automating build and deployment pipelines with GitHub Actions and Docker, hardening Linux/Cloudflare servers, and publishing practical engineering guides on Blogsify.",
    points: [
      "GitHub Actions CI/CD pipelines",
      "Docker & Linux / Nginx setup",
      "Cloudflare DNS, CDN & HSTS/CSP",
      "Engineering articles on Blogsify",
    ],
  },
];

const stats = [
  { label: "Years experience", value: "2.5+" },
  { label: "Projects shipped", value: `${projectsData.length}+` },
  { label: "Core stack", value: "MERN + Kotlin" },
  { label: "Infrastructure", value: "CI/CD + SEO" },
];

const coreSkills = [
  "React 19",
  "Next.js 15",
  "TypeScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "Tailwind CSS",
  "Kotlin",
  "Jetpack Compose",
  "Socket.IO",
  "Docker",
  "GitHub Actions",
  "CI/CD",
  "Cloudflare",
  "GA4 & GTM",
  "Technical SEO",
  "AEO / GEO",
];

const faqs = [
  {
    q: "Who is Rahul Misal (CodesRahul) and what roles do you cover?",
    a: "Full stack web developer, native Android engineer, technical SEO/AEO/GEO & digital marketing specialist, DevOps CI/CD engineer, and tech blogger based in Pune, India.",
  },
  {
    q: "What technologies and DevOps CI/CD workflows do you specialize in?",
    a: "Next.js 15, React, TypeScript, Node.js, MongoDB, PostgreSQL, and Kotlin/Jetpack Compose, paired with Docker, GitHub Actions CI/CD, Linux/Nginx, and Cloudflare CDN/SSL.",
  },
  {
    q: "Do you handle Technical SEO, AEO/GEO, and Digital Marketing?",
    a: "Yes. Schema.org JSON-LD, llms.txt for AI search engines, Core Web Vitals tuning (LCP < 1.5s, CLS < 0.05), GA4/GTM analytics, and Search Console audits proven on UdemyWala.",
  },
  {
    q: "Where do you publish technical blog posts and how can I hire you?",
    a: "I write engineering breakdowns on Blogsify (blogsify.indevs.in). For hiring or projects, use the Contact page, email codesrahul96@gmail.com, or WhatsApp +91 88051 59425.",
  },
];

export default function Home() {
  const selectedProjects = projectsData.slice(0, 6);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="border-b border-edge">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 pt-12 md:px-10 md:pb-20 md:pt-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div className="hero-rise">
            <p className="text-sm text-mist">
              Pune, India. Open to full-time roles and freelance work.
            </p>

            <h1 className="mt-6 max-w-[16ch] font-serif text-[clamp(2.7rem,6.4vw,4.9rem)] font-semibold leading-[1.08] text-balance text-chalk">
              Full stack developer and Android engineer.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-mist md:text-lg">
              I build MERN and Next.js platforms, native Kotlin Android apps, automated CI/CD pipelines, and search-optimized growth systems—and write about it on Blogsify.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/projects"
                className="inline-flex h-11 items-center rounded-full bg-acid px-6 text-sm font-medium text-[#08080A] transition-colors duration-200 hover:bg-acid/90"
              >
                View projects
              </Link>
              <a
                href={CV_LOCAL_PATH}
                download={CV_FILENAME}
                className="inline-flex h-11 items-center rounded-full border border-edge px-6 text-sm font-medium text-chalk transition-colors duration-200 hover:border-chalk/40"
              >
                Download CV
              </a>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center rounded-full border border-edge px-6 text-sm font-medium text-chalk transition-colors duration-200 hover:border-chalk/40"
              >
                Get in touch
              </Link>
            </div>
          </div>

          <div className="hero-rise [animation-delay:120ms]">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-edge bg-panel">
              <Image
                src={heroPortrait}
                alt="Rahul Misal — Full Stack Developer"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="hero-settle object-cover"
              />
            </div>
          </div>
        </div>

        {/* Hairline 4-Column Stats Bar */}
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-px border-t border-edge bg-edge md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-night px-5 py-6 md:px-10">
              <dt className="text-sm text-mist">{stat.label}</dt>
              <dd className="mt-1 font-serif text-2xl font-semibold tabular-nums text-chalk">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Hairline Tech Stack Marquee */}
      <section className="border-b border-edge bg-panel py-4 select-none">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
              {[...coreSkills, ...coreSkills].map((tech, idx) => (
                <div key={idx} className="flex items-center gap-6 px-5 text-sm text-mist">
                  <span className="h-1.5 w-1.5 rounded-full bg-acid" />
                  <span className="font-medium tracking-tight text-chalk">{tech}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Work */}
      <section className="border-b border-edge">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-edge pb-6">
            <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.1] text-chalk">
              Flagship work.
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-mist">
              Production web platforms, cross-platform mobile apps, and Linux systems software shipped with clean architecture.
            </p>
          </div>

          <ol className="divide-y divide-edge">
            {flagshipProjects.map((item) => (
              <li
                key={item.num}
                className="grid gap-5 py-8 md:grid-cols-[auto_1fr_auto] md:items-start md:gap-10 md:py-10"
              >
                <span className="font-serif text-sm tabular-nums text-mist">{item.num}</span>

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-serif text-2xl font-semibold text-chalk">
                      {item.title}
                    </h3>
                    <span className="rounded-sm border border-edge px-2 py-0.5 text-sm text-mist">
                      {item.badge}
                    </span>
                  </div>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mist">
                    {item.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-mist/80">
                    {item.stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-5 md:flex-col md:items-end md:gap-2">
                  <a
                    href={item.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-chalk underline underline-offset-4 transition-colors hover:text-acidText"
                  >
                    Live
                  </a>
                  <a
                    href={item.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-mist underline underline-offset-4 transition-colors hover:text-chalk"
                  >
                    Source
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What I Focus On (Sticky Split) */}
      <section className="border-b border-edge">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.1] text-chalk">
              What I focus on.
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-mist">
              End-to-end engineering across web platforms, native Android apps, Technical SEO/AEO, DevOps CI/CD pipelines, and technical writing.
            </p>
            <div className="pt-2">
              <Link
                href="/services"
                className="text-sm text-chalk underline underline-offset-4 transition-colors hover:text-acidText"
              >
                Read about services
              </Link>
            </div>
          </div>

          <div className="divide-y divide-edge border-t border-edge">
            {focusAreas.map((area) => (
              <article
                key={area.num}
                className="grid gap-4 py-8 md:grid-cols-[auto_1fr] md:gap-8"
              >
                <span className="font-serif text-sm tabular-nums text-mist">{area.num}</span>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-chalk">
                    {area.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist">{area.summary}</p>
                  <ul className="mt-5 grid gap-2 text-sm text-mist sm:grid-cols-2">
                    {area.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-acid" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Projects Grid */}
      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-edge pb-6">
            <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.1] text-chalk">
              Selected projects.
            </h2>
            <Link
              href="/projects"
              className="text-sm text-chalk underline underline-offset-4 transition-colors hover:text-acidText"
            >
              All {projectsData.length} projects
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {selectedProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="border-t border-edge">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:px-10 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.1] text-chalk">
              Frequently asked.
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-mist">
              Common questions around engineering stack, SEO deliverables, and availability.
            </p>
          </div>

          <dl className="divide-y divide-edge border-t border-edge">
            {faqs.map((item) => (
              <div key={item.q} className="py-6">
                <dt className="font-serif text-lg font-semibold text-chalk">{item.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-mist">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Bottom CTA Strip */}
      <ContactStrip />
    </div>
  );
}
