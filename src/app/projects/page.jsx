"use client";

import React, { useState, useMemo } from "react";
import ProjectCard from "../../components/ProjectCard";
import ContactStrip from "../../components/ContactStrip";
import projectsData from "../../data/projects.json";

export const dynamic = "force-dynamic";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const projects = useMemo(
    () => (Array.isArray(projectsData) ? projectsData : []),
    []
  );

  const categories = useMemo(
    () => ["All", "Web Development", "Frontend", "Android App", "Desktop App"],
    []
  );

  const categoryCounts = useMemo(() => {
    const counts = { All: projects.length };
    projects.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    let filtered = projects;
    if (filter !== "All") {
      filtered = filtered.filter(
        (p) => p.category.trim().toLowerCase() === filter.trim().toLowerCase()
      );
    }
    if (searchTerm.trim() !== "") {
      const term = searchTerm.toLowerCase().trim();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term) ||
          p.technologies.some((tech) => tech.toLowerCase().includes(term))
      );
    }
    return filtered;
  }, [projects, filter, searchTerm]);

  return (
    <div className="w-full">
      <section className="border-b border-edge">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
          <p className="text-sm text-mist">Portfolio</p>
          <h1 className="mt-4 font-serif text-[clamp(2.6rem,6vw,4.5rem)] font-semibold leading-[1.08] text-chalk">
            Selected works.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-mist md:text-lg">
            Web platforms, native Android applications, and Linux desktop tools built and shipped.
          </p>

          {/* Filter & Search Bar */}
          <div className="mt-10 flex flex-col gap-4 border-t border-edge pt-8 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter projects by platform"
              className="flex flex-wrap gap-2"
            >
              {categories.map((category) => {
                const isActive = filter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setFilter(category)}
                    className={`h-10 rounded-full border px-4 text-sm transition-colors duration-200 ${
                      isActive
                        ? "border-acid bg-acid font-medium text-[#08080A]"
                        : "border-edge text-mist hover:border-chalk/30 hover:text-chalk"
                    }`}
                  >
                    {category}{" "}
                    <span className="opacity-70">({categoryCounts[category] || 0})</span>
                  </button>
                );
              })}
            </div>

            <div className="w-full lg:w-72">
              <input
                type="text"
                placeholder="Search by name or tech..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search projects"
                className="h-10 w-full rounded-sm border border-edge bg-panel px-3.5 text-sm text-chalk placeholder:text-mist/60 focus:border-acid focus:outline-none focus-visible:ring-2 focus-visible:ring-acid/40"
              />
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-5 py-12 md:px-10 md:py-16">
          <p className="mb-6 text-sm text-mist">
            {filteredProjects.length}{" "}
            {filteredProjects.length === 1 ? "project" : "projects"} shown
          </p>

          {filteredProjects.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="border border-edge bg-panel px-6 py-12 text-center text-sm text-mist">
              No projects match your current filter.
            </div>
          )}
        </div>
      </section>

      <ContactStrip />
    </div>
  );
}
