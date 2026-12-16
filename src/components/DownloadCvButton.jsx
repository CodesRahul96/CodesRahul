"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { track } from "@vercel/analytics";
import { CV_DOWNLOAD_URL, CV_FILENAME } from "../constants";

export default function DownloadCvButton({
  variant = "default",
  className = "",
  onDownload,
  label = "Download CV",
}) {
  const [downloaded, setDownloaded] = useState(false);

  const handleClick = () => {
    setDownloaded(true);
    toast.success(`Downloading ${CV_FILENAME}`);
    try {
      track("cv_download", { source: variant });
    } catch (_) {}
    if (typeof onDownload === "function") {
      onDownload();
    }
    setTimeout(() => setDownloaded(false), 2200);
  };

  if (variant === "link") {
    return (
      <a
        href={CV_DOWNLOAD_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        title="Download Rahul Misal CV (PDF)"
        className={`inline-flex items-center gap-1.5 text-sm text-mist transition-colors hover:text-chalk ${className}`}
      >
        <span>{downloaded ? "CV Downloaded" : label}</span>
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {downloaded ? (
            <path d="M20 6L9 17l-5-5" />
          ) : (
            <>
              <path d="M12 3v12" />
              <path d="M7 10l5 5 5-5" />
              <path d="M5 21h14" />
            </>
          )}
        </svg>
      </a>
    );
  }

  const sizeClasses =
    variant === "compact"
      ? "h-10 px-4 text-sm"
      : variant === "full"
        ? "h-11 w-full justify-center px-5 text-sm"
        : "h-11 px-6 text-sm";

  return (
    <a
      href={CV_DOWNLOAD_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      title="Download Rahul Misal CV (PDF)"
      aria-label="Download Rahul Misal CV as PDF"
      className={`group inline-flex shrink-0 items-center gap-2 rounded-full border border-edge font-medium text-chalk transition-colors duration-200 hover:border-chalk/40 active:scale-[0.98] ${sizeClasses} ${className}`}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={`transition-transform duration-200 ${
          downloaded ? "text-acidText" : "group-hover:translate-y-0.5"
        }`}
      >
        {downloaded ? (
          <path d="M20 6L9 17l-5-5" />
        ) : (
          <>
            <path d="M12 3v12" />
            <path d="M7 10l5 5 5-5" />
            <path d="M5 21h14" />
          </>
        )}
      </svg>
      <span>{downloaded ? "CV Downloaded" : label}</span>
    </a>
  );
}
