"use client";

import React from "react";
import Link from "next/link";
import { NAV_LINKS, CV_LOCAL_PATH, CV_FILENAME } from "../constants";

function Footer() {
  return (
    <footer className="border-t border-edge bg-panel">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-[1.5fr_1fr_1fr] md:px-10 md:py-16">
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 font-serif text-xl font-semibold text-chalk"
          >
            <img
              src="/logo.svg"
              alt="CodesRahul logo"
              width={24}
              height={24}
              className="h-6 w-6 shrink-0"
            />
            <span>
              CodesRahul<span className="text-acidText">.</span>
            </span>
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-mist">
            Full stack developer and Android engineer based in Pune, India. Building Next.js web platforms, native Kotlin apps, and search-ready storefronts.
          </p>
          <div className="flex items-center gap-2.5 text-sm text-chalk">
            <span className="h-2 w-2 rounded-full bg-acid" />
            <span>Open to full-time roles and freelance work</span>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-medium text-chalk">Pages</h3>
          <ul className="space-y-2">
            {NAV_LINKS.map((item) => (
              <li key={item.name}>
                {item.external ? (
                  <a
                    href={item.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-mist transition-colors hover:text-chalk"
                  >
                    {item.name} ↗
                  </a>
                ) : (
                  <Link
                    href={item.path}
                    className="text-sm text-mist transition-colors hover:text-chalk"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            ))}
            <li>
              <a
                href={CV_LOCAL_PATH}
                download={CV_FILENAME}
                className="text-sm text-mist transition-colors hover:text-chalk"
              >
                Download CV
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-medium text-chalk">Contact</h3>
          <ul className="space-y-2 text-sm text-mist">
            <li>
              <a href="mailto:codesrahul96@gmail.com" className="transition-colors hover:text-chalk">
                Email
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/918805159425"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-chalk"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href="https://github.com/codesrahul96"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-chalk"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://linkedin.com/in/codesrahul"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-chalk"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://blogsify.indevs.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-chalk"
              >
                Blogsify
              </a>
            </li>
            <li className="pt-1 text-mist/80">Pune, Maharashtra, India</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-edge">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 text-sm text-mist sm:flex-row sm:items-center sm:justify-between md:px-10">
          <span>© {new Date().getFullYear()} Rahul Misal · CodesRahul</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span>Engineered in Pune, India</span>
            <a href="/sitemap.xml" className="transition-colors hover:text-chalk">
              Sitemap
            </a>
            <a href="/llms.txt" className="transition-colors hover:text-chalk">
              llms.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default React.memo(Footer);
