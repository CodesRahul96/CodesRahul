"use client";

import React, { useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, CV_LOCAL_PATH, CV_FILENAME } from "../constants";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-edge bg-night/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:h-20 md:px-10">
        {/* Brand */}
        <Link
          href="/"
          prefetch={true}
          className="inline-flex shrink-0 items-center gap-2.5 font-serif text-lg font-semibold text-chalk"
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

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-6 lg:gap-7 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = pathname === item.path;
            return item.external ? (
              <a
                key={item.name}
                href={item.path}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap text-sm text-mist transition-colors duration-200 hover:text-chalk"
              >
                {item.name} ↗
              </a>
            ) : (
              <Link
                key={item.name}
                href={item.path}
                prefetch={true}
                className={`whitespace-nowrap text-sm transition-colors duration-200 ${
                  isActive ? "text-chalk font-medium" : "text-mist hover:text-chalk"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <a
            href={CV_LOCAL_PATH}
            download={CV_FILENAME}
            className="inline-flex h-10 shrink-0 items-center rounded-full border border-edge px-4 text-sm font-medium text-chalk transition-colors duration-200 hover:border-chalk/40"
          >
            Download CV
          </a>
          <Link
            href="/contact"
            className="inline-flex h-10 shrink-0 items-center rounded-full bg-acid px-5 text-sm font-medium text-[#08080A] transition-colors duration-200 hover:bg-acid/90"
          >
            Get in touch
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2.5 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={toggleMenu}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-edge text-chalk transition-colors hover:border-chalk/40"
          >
            {isOpen ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M4 8h16M4 16h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div id="mobile-nav" className="border-t border-edge bg-night px-5 pb-6 md:hidden">
          <nav aria-label="Mobile" className="divide-y divide-edge">
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.path;
              return item.external ? (
                <a
                  key={item.name}
                  href={item.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="block py-3.5 text-sm text-mist"
                >
                  {item.name} ↗
                </a>
              ) : (
                <Link
                  key={item.name}
                  href={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`block py-3.5 text-sm ${
                    isActive ? "text-chalk font-medium" : "text-mist"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5">
            <a
              href={CV_LOCAL_PATH}
              download={CV_FILENAME}
              onClick={() => setIsOpen(false)}
              className="flex h-11 w-full items-center justify-center rounded-full border border-edge text-sm font-medium text-chalk"
            >
              Download CV
            </a>
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="flex h-11 w-full items-center justify-center rounded-full bg-acid text-sm font-medium text-[#08080A]"
            >
              Get in touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
