"use client";

import React, { useState } from "react";
import Navbar from "../../components/Navbar";
import ProjectCard from "../../components/ProjectCard";
import { projects } from "../../data/mockData";
import { useLanguage } from "../../context/LanguageContext";

const PageFooter = () => (
  <footer className="border-t border-neutral-900/40 py-10 text-center">
    <p className="text-[11px] font-mono text-neutral-700">
      Rosyiq Nuril Hidayat &copy; {new Date().getFullYear()}
    </p>
  </footer>
);

export default function ProjectsPage() {
  const { t } = useLanguage();
  const [activeType, setActiveType] = useState<"All" | "Web" | "Mobile">("All");
  const [activeCategory, setActiveCategory] = useState<
    "All" | "Personal Project" | "Internship" | "Freelance" | "Professional"
  >("All");

  const types = ["All", "Web", "Mobile"] as const;
  const categories = ["All", "Personal Project", "Internship", "Freelance", "Professional"] as const;

  const filtered = projects.filter((p) => {
    const matchType = activeType === "All" || p.type === activeType;
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    return matchType && matchCat;
  });

  return (
    <div className="min-h-screen bg-[#080c14] text-neutral-100 font-sans selection:bg-blue-500/30 selection:text-blue-200">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 pt-24 pb-16 space-y-8">

        {/* Header */}
        <div className="border-b border-neutral-900/60 pb-8">
          <h1 className="text-3xl font-bold text-white mb-2">{t("projects.title")}</h1>
          <p className="text-neutral-500 text-sm max-w-2xl">{t("projects.subtitle")}</p>
        </div>

        {/* Filters */}
        <div className="glass rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-mono text-neutral-600 uppercase tracking-wider w-14 shrink-0">
              {t("projects.filter.type")}
            </span>
            <div className="flex flex-wrap gap-2">
              {types.map((type) => (
                <button key={type} onClick={() => setActiveType(type)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    activeType === type
                      ? "bg-blue-600 text-white shadow-md shadow-blue-700/20"
                      : "bg-neutral-900 text-neutral-500 hover:text-neutral-200 hover:bg-neutral-800 border border-neutral-800"
                  }`}>
                  {type}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-mono text-neutral-600 uppercase tracking-wider w-14 shrink-0">
              {t("projects.filter.category")}
            </span>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button key={c} onClick={() => setActiveCategory(c)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    activeCategory === c
                      ? "bg-blue-600 text-white shadow-md shadow-blue-700/20"
                      : "bg-neutral-900 text-neutral-500 hover:text-neutral-200 hover:bg-neutral-800 border border-neutral-800"
                  }`}>
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="text-[11px] font-mono text-neutral-600">{filtered.length} proyek</p>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center text-sm text-neutral-600 border border-dashed border-neutral-800 rounded-2xl">
            {t("projects.empty")}
          </div>
        )}

        <PageFooter />
      </main>
    </div>
  );
}
