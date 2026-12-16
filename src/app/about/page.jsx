import React from "react";
import Link from "next/link";
import ContactStrip from "../../components/ContactStrip";
import { CV_LOCAL_PATH, CV_FILENAME } from "../../constants";

export const metadata = {
  title: "About Rahul Misal — Full Stack, Android, Technical SEO & DevOps Engineer | Pune",
  description:
    "Rahul Misal (CodesRahul) — Full Stack Developer, Native Android Engineer, Technical SEO/AEO/GEO & Digital Marketing Specialist, DevOps CI/CD Engineer, and Tech Blogger in Pune, India.",
  alternates: {
    canonical: "https://www.codesrahul.in/about",
  },
  openGraph: {
    title: "About Rahul Misal — Full Stack, Android, SEO & DevOps Engineer",
    description:
      "2.5+ years building Next.js/MERN platforms, Kotlin Android apps, automated CI/CD pipelines, and search-optimized growth systems.",
    url: "https://www.codesrahul.in/about",
  },
};

const stats = [
  { label: "Years shipping", value: "2.5+" },
  { label: "Projects built", value: "20+" },
  { label: "Primary base", value: "Pune, IN" },
  { label: "Availability", value: "Immediate" },
];

const stackGroups = [
  {
    title: "Web",
    items: [
      "React 19",
      "Next.js 15",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "Socket.IO",
      "Zod",
    ],
  },
  {
    title: "Mobile",
    items: [
      "Kotlin",
      "Jetpack Compose",
      "Compose Multiplatform",
      "Android Studio",
      "Room DB",
      "libmpv / ExoPlayer",
      "React Native",
      "Material 3",
    ],
  },
  {
    title: "DevOps & CI/CD",
    items: [
      "GitHub Actions",
      "Docker",
      "Linux & Bash",
      "Nginx",
      "Cloudflare DNS / CDN",
      "Vercel & Netlify",
      "MongoDB",
      "PostgreSQL / Neon",
      "HSTS & CSP",
    ],
  },
  {
    title: "SEO, AEO & Marketing",
    items: [
      "Technical SEO",
      "AEO & GEO (llms.txt)",
      "Schema.org JSON-LD",
      "Core Web Vitals",
      "Google Search Console",
      "GA4 & GTM",
      "Google Merchant Feeds",
      "Technical Blogging (Blogsify)",
    ],
  },
];

const timeline = [
  {
    period: "2023 — Present",
    title: "Full Stack, Android, DevOps & SEO Engineer",
    org: "Freelance & Independent Products",
    detail:
      "Shipping Next.js and MERN web platforms, Kotlin Android apps, Docker/GitHub Actions CI/CD pipelines, and technical SEO/AEO audits with 95+ Lighthouse scores.",
  },
  {
    period: "2024 — Present",
    title: "Technical Blogger & Founder",
    org: "Blogsify (blogsify.indevs.in)",
    detail:
      "Writing code-backed tutorials and architecture guides covering Next.js, MERN stack, Android Kotlin, Linux systems, and technical SEO.",
  },
  {
    period: "2017 — 2020",
    title: "B.Sc. in Computer Science",
    org: "Savitribai Phule Pune University",
    detail:
      "Core computer science fundamentals, object-oriented design, relational database systems (RDBMS), operating systems, and web engineering.",
  },
];

const principles = [
  {
    num: "01",
    title: "Shipped proof over buzzwords",
    desc: "Every project is backed by real repositories, live deployments, verified Core Web Vitals, and reproducible test suites.",
  },
  {
    num: "02",
    title: "Clean architecture by default",
    desc: "Authoritative server validation, strict HTTP security headers, zero-flicker theme handling, and readable modular code.",
  },
  {
    num: "03",
    title: "Clear communication & deadlines",
    desc: "Structured milestone updates, transparent trade-offs, and fast turnaround for both startup teams and freelance clients.",
  },
];

export default function About() {
  return (
    <div className="w-full">
      {/* Intro + 2x2 Boxed Stats */}
      <section className="border-b border-edge">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:px-10 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="space-y-5">
            <p className="text-sm text-mist">About</p>
            <h1 className="font-serif text-[clamp(2.6rem,6vw,4.5rem)] font-semibold leading-[1.08] text-chalk">
              Rahul Misal.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-mist md:text-lg">
              Full stack web developer, native Android engineer, technical SEO/AEO/GEO &amp; digital marketing specialist, DevOps CI/CD engineer, and tech blogger based in Pune, India.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact"
                className="inline-flex h-11 items-center rounded-full bg-acid px-6 text-sm font-medium text-[#08080A] transition-colors hover:bg-acid/90"
              >
                Get in touch
              </Link>
              <a
                href={CV_LOCAL_PATH}
                download={CV_FILENAME}
                className="inline-flex h-11 items-center rounded-full border border-edge px-6 text-sm font-medium text-chalk transition-colors hover:border-chalk/40"
              >
                Download CV
              </a>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-px self-start border border-edge bg-edge">
            {stats.map((s) => (
              <div key={s.label} className="bg-panel px-5 py-6">
                <dt className="text-sm text-mist">{s.label}</dt>
                <dd className="mt-1 font-serif text-2xl font-semibold tabular-nums text-chalk">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Stack and Tools */}
      <section className="border-b border-edge">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
          <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.1] text-chalk">
            Stack and tools.
          </h2>

          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {stackGroups.map((group) => (
              <div key={group.title} className="border-t border-edge pt-5">
                <h3 className="font-serif text-xl font-semibold text-chalk">{group.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-sm border border-edge px-2.5 py-1 text-xs text-mist"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Education */}
      <section className="border-b border-edge">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
          <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.1] text-chalk">
            Experience &amp; education.
          </h2>
          <ol className="mt-8 divide-y divide-edge border-t border-edge">
            {timeline.map((row) => (
              <li
                key={row.title}
                className="grid gap-4 py-8 md:grid-cols-[200px_1fr] md:gap-10"
              >
                <span className="font-serif text-sm tabular-nums text-mist">{row.period}</span>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-chalk">{row.title}</h3>
                  <p className="mt-1 text-sm text-acidText">{row.org}</p>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mist">{row.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* How I Work */}
      <section className="bg-panel">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.1] text-chalk">
              How I work.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-mist">
              Practical engineering habits focused on reliability, speed, and long-term maintainability.
            </p>
          </div>

          <div className="divide-y divide-edge border-t border-edge">
            {principles.map((p) => (
              <div key={p.num} className="grid gap-3 py-7 md:grid-cols-[auto_1fr] md:gap-8">
                <span className="font-serif text-sm tabular-nums text-mist">{p.num}</span>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-chalk">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactStrip />
    </div>
  );
}
