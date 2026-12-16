"use client";

import React, { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight, FaExpand, FaTimes } from "react-icons/fa";
import * as projectImages from "../assets/projects";

const ProjectCard = React.memo(function ProjectCard({ project }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const cardTouchStartX = useRef(null);
  const cardTouchStartY = useRef(null);
  const modalTouchStartX = useRef(null);
  const modalTouchStartY = useRef(null);

  const imageList = useMemo(() => {
    let raw;
    if (Array.isArray(project.images) && project.images.length > 0) {
      raw = project.images;
    } else if (project.image) {
      const resolved = projectImages[project.image] || project.image;
      raw = Array.isArray(resolved) ? resolved : [resolved];
    } else {
      raw = [projectImages.comingsoon];
    }

    const flattened = raw
      .flat(Infinity)
      .map((item) => (typeof item === "string" ? projectImages[item] || item : item))
      .filter(Boolean);

    return flattened.length > 0 ? flattened : [projectImages.comingsoon];
  }, [project.image, project.images]);

  const hasMultipleImages = imageList.length > 1;
  const currentImage = imageList[currentIdx] || projectImages.comingsoon;

  const handlePrev = useCallback(
    (e) => {
      e?.preventDefault?.();
      e?.stopPropagation?.();
      setCurrentIdx((prev) => (prev === 0 ? imageList.length - 1 : prev - 1));
    },
    [imageList.length]
  );

  const handleNext = useCallback(
    (e) => {
      e?.preventDefault?.();
      e?.stopPropagation?.();
      setCurrentIdx((prev) => (prev === imageList.length - 1 ? 0 : prev + 1));
    },
    [imageList.length]
  );

  useEffect(() => {
    if (!isLightboxOpen) return;
    document.body.classList.add("lightbox-open");

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsLightboxOpen(false);
      if (e.key === "ArrowLeft" && hasMultipleImages) handlePrev();
      if (e.key === "ArrowRight" && hasMultipleImages) handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.classList.remove("lightbox-open");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLightboxOpen, hasMultipleImages, handlePrev, handleNext]);

  const handleTouchStart = (startXRef, startYRef) => (e) => {
    startXRef.current = e.touches[0].clientX;
    startYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (startXRef, startYRef) => (e) => {
    if (startXRef.current === null) return;
    const dx = startXRef.current - e.changedTouches[0].clientX;
    const dy = Math.abs(startYRef.current - e.changedTouches[0].clientY);
    if (Math.abs(dx) > 40 && Math.abs(dx) > dy) {
      if (dx > 0) handleNext();
      else handlePrev();
    }
    startXRef.current = null;
    startYRef.current = null;
  };

  const shortCategory =
    project.category === "Web Development"
      ? "Web"
      : project.category === "Android App"
        ? "Android"
        : project.category === "Desktop App"
          ? "Desktop"
          : project.category;

  return (
    <>
      <article className="group flex flex-col overflow-hidden border border-edge bg-panel transition-colors duration-300 hover:border-chalk/25">
        {/* Media Stage */}
        <div
          className="relative aspect-[4/3] w-full overflow-hidden border-b border-edge bg-night cursor-pointer"
          onClick={() => setIsLightboxOpen(true)}
          onTouchStart={handleTouchStart(cardTouchStartX, cardTouchStartY)}
          onTouchEnd={handleTouchEnd(cardTouchStartX, cardTouchStartY)}
        >
          <Image
            src={currentImage}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsLightboxOpen(true);
            }}
            aria-label={`Inspect ${project.title} screenshot`}
            className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center border border-edge bg-night/80 text-chalk opacity-0 transition-opacity duration-200 group-hover:opacity-100 hover:border-acid"
          >
            <FaExpand className="text-xs" />
          </button>

          {hasMultipleImages && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous image"
                className="absolute left-2.5 top-1/2 z-10 -translate-y-1/2 flex h-8 w-8 items-center justify-center border border-edge bg-night/80 text-chalk opacity-0 transition-opacity group-hover:opacity-100 hover:border-acid"
              >
                <FaChevronLeft className="text-xs" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next image"
                className="absolute right-2.5 top-1/2 z-10 -translate-y-1/2 flex h-8 w-8 items-center justify-center border border-edge bg-night/80 text-chalk opacity-0 transition-opacity group-hover:opacity-100 hover:border-acid"
              >
                <FaChevronRight className="text-xs" />
              </button>
              <div className="absolute bottom-2.5 left-1/2 z-10 -translate-x-1/2 flex gap-1.5">
                {imageList.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-1.5 w-1.5 rounded-full ${
                      idx === currentIdx ? "bg-acid" : "bg-chalk/40"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Card Body */}
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center justify-between gap-3 text-sm text-mist">
            <span>{shortCategory}</span>
            {project.contributed && (
              <span className="rounded-sm border border-edge px-2 py-0.5 text-xs text-mist">
                Open Source
              </span>
            )}
          </div>

          <h3 className="mt-2 font-serif text-xl font-semibold text-chalk">
            {project.title}
          </h3>

          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-mist">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-sm text-mist/80">
            {(project.technologies || []).slice(0, 5).map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap gap-4 pt-5 text-sm">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-chalk underline underline-offset-4 transition-colors hover:text-acidText"
              >
                Live
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-mist underline underline-offset-4 transition-colors hover:text-chalk"
              >
                Source
              </a>
            )}
          </div>
        </div>
      </article>

      {/* Lightbox Portal */}
      {isMounted &&
        isLightboxOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
            onClick={() => setIsLightboxOpen(false)}
            onTouchStart={handleTouchStart(modalTouchStartX, modalTouchStartY)}
            onTouchEnd={handleTouchEnd(modalTouchStartX, modalTouchStartY)}
          >
            <div
              className="relative max-h-[90vh] max-w-5xl w-full border border-edge bg-panel p-3 sm:p-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between gap-4 border-b border-edge pb-3">
                <div>
                  <h4 className="font-serif text-base font-semibold text-chalk">
                    {project.title}
                  </h4>
                  <p className="text-xs text-mist">{project.category}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(false)}
                  aria-label="Close lightbox"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-edge text-chalk hover:border-chalk/40"
                >
                  <FaTimes className="text-sm" />
                </button>
              </div>

              <div className="relative aspect-video w-full overflow-hidden bg-night">
                <Image
                  src={currentImage}
                  alt={project.title}
                  fill
                  className="object-contain"
                />
                {hasMultipleImages && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-edge bg-night/80 text-chalk hover:border-acid"
                    >
                      <FaChevronLeft />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-edge bg-night/80 text-chalk hover:border-acid"
                    >
                      <FaChevronRight />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
});

export default ProjectCard;
