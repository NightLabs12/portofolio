"use client";

import React from "react";
import { Project } from "../data/mockData";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width={14} height={14} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function ProjectCard({ project }: { project: Project }) {
  const { loc } = useLanguage();

  return (
    <div className="group flex flex-col h-full bg-neutral-900/50 border border-neutral-800/60 hover:border-blue-500/30 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-blue-900/10">

      {/* Thumbnail */}
      <Link href={`/projects/${project.slug}`} className="block overflow-hidden aspect-video bg-neutral-950 border-b border-neutral-800/60">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-500"
        />
      </Link>

      {/* Body */}
      <div className="flex flex-col flex-grow p-5 gap-3">
        {/* Badges */}
        <div className="flex items-center gap-2">
          <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400">
            {project.category}
          </span>
          <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-neutral-800 border border-neutral-700/50 text-neutral-500">
            {project.type}
          </span>
        </div>

        {/* Title */}
        <Link href={`/projects/${project.slug}`}>
          <h3 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors line-clamp-1">
            {project.title}
          </h3>
        </Link>

        {/* Description */}
        <p className="text-xs text-neutral-500 leading-relaxed line-clamp-2 flex-grow">
          {loc(project.description)}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="text-[9px] font-mono px-1.5 py-0.5 bg-neutral-950 text-neutral-500 border border-neutral-800 rounded">
              {tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-neutral-800/50 mt-auto">
          <Link
            href={`/projects/${project.slug}`}
            className="text-xs text-neutral-500 hover:text-blue-400 transition-colors flex items-center gap-1"
          >
            Selengkapnya <ArrowUpRight size={11} />
          </Link>
          <div className="flex items-center gap-1">
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="p-1.5 rounded-lg text-neutral-600 hover:text-neutral-300 hover:bg-neutral-800 transition-all">
              <GithubIcon />
            </a>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-1.5 rounded-lg text-neutral-600 hover:text-neutral-300 hover:bg-neutral-800 transition-all">
                <ExternalLink size={13} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
