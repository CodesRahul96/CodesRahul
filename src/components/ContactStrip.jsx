import React from "react";
import Link from "next/link";
import { CV_LOCAL_PATH, CV_FILENAME } from "../constants";

export default function ContactStrip({
  title = "Have a product to build or a site to fix?",
  subtitle = "Available for full-time engineering roles, freelance builds, and technical SEO audits.",
}) {
  return (
    <section className="border-t border-edge">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between md:px-10 md:py-16">
        <div className="space-y-2">
          <h2 className="font-serif text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold leading-[1.15] text-chalk">
            {title}
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-mist">{subtitle}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex h-11 items-center rounded-full bg-acid px-6 text-sm font-medium text-[#08080A] transition-colors duration-200 hover:bg-acid/90"
          >
            Get in touch
          </Link>
          <a
            href={CV_LOCAL_PATH}
            download={CV_FILENAME}
            className="inline-flex h-11 items-center rounded-full border border-edge px-6 text-sm font-medium text-chalk transition-colors duration-200 hover:border-chalk/40"
          >
            Download CV
          </a>
          <a
            href="mailto:codesrahul96@gmail.com"
            className="inline-flex h-11 items-center rounded-full border border-edge px-6 text-sm font-medium text-chalk transition-colors duration-200 hover:border-chalk/40"
          >
            Email directly
          </a>
        </div>
      </div>
    </section>
  );
}
