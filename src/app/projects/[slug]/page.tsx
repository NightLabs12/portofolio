"use client";

import React, { use, useState, useEffect } from "react";
import Navbar from "../../../components/Navbar";
import { projects } from "../../../data/mockData";
import { ArrowLeft, Eye, Share2, Check, Terminal, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "../../../context/LanguageContext";
import { supabase } from "../../../lib/supabase";

// Helper component for styled tech badges based on technology names
function TechBadge({ tech }: { tech: string }) {
  const techLower = tech.toLowerCase();
  let colorClasses = "border-neutral-800 bg-neutral-900/50 text-neutral-400";
  
  if (techLower.includes("laravel")) {
    colorClasses = "border-red-950/60 bg-red-950/10 text-red-400";
  } else if (techLower.includes("flutter")) {
    colorClasses = "border-sky-950/60 bg-sky-950/10 text-sky-400";
  } else if (techLower.includes("golang")) {
    colorClasses = "border-cyan-950/60 bg-cyan-950/10 text-cyan-400";
  } else if (techLower.includes("postgre")) {
    colorClasses = "border-blue-950/60 bg-blue-950/10 text-blue-400";
  } else if (techLower.includes("redis")) {
    colorClasses = "border-rose-950/60 bg-rose-950/10 text-rose-400";
  } else if (techLower.includes("mysql")) {
    colorClasses = "border-amber-950/60 bg-amber-950/10 text-amber-400";
  } else if (techLower.includes("tailwind")) {
    colorClasses = "border-teal-950/60 bg-teal-950/10 text-teal-400";
  } else if (techLower.includes("kotlin") || techLower.includes("java")) {
    colorClasses = "border-purple-950/60 bg-purple-950/10 text-purple-400";
  } else if (techLower.includes("android")) {
    colorClasses = "border-emerald-950/60 bg-emerald-950/10 text-emerald-400";
  } else if (techLower.includes("typescript") || techLower.includes("next")) {
    colorClasses = "border-indigo-950/60 bg-indigo-950/10 text-indigo-400";
  } else if (techLower.includes("react")) {
    colorClasses = "border-cyan-950/60 bg-cyan-950/10 text-cyan-400";
  } else if (techLower.includes("vite")) {
    colorClasses = "border-violet-950/60 bg-violet-950/10 text-violet-400";
  } else if (techLower.includes("framer")) {
    colorClasses = "border-fuchsia-950/60 bg-fuchsia-950/10 text-fuchsia-400";
  }

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-mono font-medium border ${colorClasses}`}>
      {tech}
    </span>
  );
}

export default function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [copied, setCopied] = useState(false);
  const [imageOpen, setImageOpen] = useState(false);
  const { t, loc } = useLanguage();

  const project = projects.find((p) => p.slug === slug);
  const [views, setViews] = useState(project ? project.views : 0);

  useEffect(() => {
    if (!project || !supabase) return;
    const client = supabase;

    async function incrementAndFetchViews() {
      try {
        // Panggil RPC increment_views di Supabase
        const { data, error } = await client.rpc("increment_views", {
          project_slug: slug,
        });

        if (error) {
          console.warn("Gagal memanggil RPC increment_views, mencoba fetch manual:", error);
          
          // Jika RPC gagal (belum dibuat), coba ambil nilai views saat ini dari tabel
          const { data: selectData, error: selectError } = await client
            .from("project_views")
            .select("views")
            .eq("slug", slug)
            .single();

          if (!selectError && selectData) {
            setViews(selectData.views);
          }
        } else if (data !== null) {
          setViews(data);
        }
      } catch (err) {
        console.error("Gagal melakukan sinkronisasi views Supabase:", err);
      }
    }

    incrementAndFetchViews();
  }, [slug, project]);

  if (!project) {
    return (
      <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col items-center justify-center font-mono p-4">
        <p className="text-sm text-neutral-500 mb-4">Proyek tidak ditemukan.</p>
        <Link href="/projects" className="text-xs text-indigo-400 hover:underline">
          Kembali ke Daftar Proyek
        </Link>
      </div>
    );
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Tutup lightbox saat tekan Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setImageOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const SidebarCard = () => (
    <div className="glass border border-neutral-900/60 p-6 rounded-2xl space-y-5 bg-neutral-900/10">
      {/* Kategori & Tipe */}
      <div>
        <h3 className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider mb-2">Kategori</h3>
        <div className="flex flex-wrap gap-2">
          <span className="px-2.5 py-1 text-[10px] font-mono font-medium rounded-lg bg-blue-600/10 border border-blue-500/20 text-blue-400">
            {project.type}
          </span>
          <span className="px-2.5 py-1 text-[10px] font-mono font-medium rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            {project.category}
          </span>
        </div>
      </div>

      <div className="border-b border-neutral-900/60" />

      {/* Tech Stack */}
      <div>
        <h3 className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider mb-2.5">{t("detail.techStack")}</h3>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <TechBadge key={tag} tech={tag} />
          ))}
        </div>
      </div>

      <div className="border-b border-neutral-900/60" />

      {/* Arsitektur Detail */}
      <div>
        <h3 className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider mb-3">Arsitektur</h3>
        <ul className="text-xs space-y-3">
          <li className="space-y-0.5">
            <span className="text-neutral-500 text-[10px] font-mono">Frontend</span>
            <p className="text-neutral-300 font-medium leading-relaxed">{project.architecture.frontend}</p>
          </li>
          <li className="space-y-0.5">
            <span className="text-neutral-500 text-[10px] font-mono">Backend</span>
            <p className="text-neutral-300 font-medium leading-relaxed">{project.architecture.backend}</p>
          </li>
          <li className="space-y-0.5">
            <span className="text-neutral-500 text-[10px] font-mono">Database</span>
            <p className="text-neutral-300 font-medium leading-relaxed">{project.architecture.database}</p>
          </li>
          {project.architecture.infrastructure && (
            <li className="space-y-0.5">
              <span className="text-neutral-500 text-[10px] font-mono">Infrastruktur</span>
              <p className="text-neutral-300 font-medium leading-relaxed">{project.architecture.infrastructure}</p>
            </li>
          )}
        </ul>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#080c14] text-neutral-100 font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          
          {/* Kolom Kiri: Konten Detail (Naratif & Gambar) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Back Button */}
            <div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-xs font-medium text-neutral-500 hover:text-neutral-300 transition-colors cursor-pointer"
              >
                <ArrowLeft size={14} />
                <span>{t("detail.back")}</span>
              </Link>
            </div>

            {/* Title */}
            <h1 className="text-2xl lg:text-3xl font-bold text-white leading-tight">
              {project.title}
            </h1>

            {/* Description */}
            <p className="text-neutral-400 text-sm leading-relaxed">
              {loc(project.description)}
            </p>

            {/* Live demo + source links */}
            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-blue-600 text-white hover:bg-blue-500 transition-colors"
                >
                  <ExternalLink size={14} />
                  <span>{t("detail.liveDemo")}</span>
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700 transition-colors"
              >
                <Terminal size={14} />
                <span>{t("detail.sourceCode")}</span>
              </a>
            </div>

            {project.liveUrl && (
              <p className="text-[11px] font-mono text-neutral-600 -mt-3">
                {t("detail.demoNote")}
              </p>
            )}

            {/* Banner Image — klik untuk perbesar */}
            <div
              className="w-full aspect-video rounded-2xl overflow-hidden border border-neutral-900 bg-neutral-900/40 cursor-zoom-in group relative"
              onClick={() => setImageOpen(true)}
              title="Klik untuk perbesar"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <span className="bg-black/60 text-white text-xs font-mono px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/10">
                  🔍 Klik untuk perbesar
                </span>
              </div>
            </div>

            {/* Lightbox Modal */}
            {imageOpen && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm"
                onClick={() => setImageOpen(false)}
              >
                <div
                  className="relative max-w-[92vw] max-h-[90vh] rounded-2xl overflow-hidden shadow-2xl border border-white/10"
                  onClick={(e) => e.stopPropagation()}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-contain max-h-[88vh]"
                  />
                  <button
                    onClick={() => setImageOpen(false)}
                    className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/90 transition-colors border border-white/10 text-sm font-bold"
                    aria-label="Tutup"
                  >
                    ✕
                  </button>
                </div>
              </div>
            )}

            {/* Mobile Sidebar Card (Hanya muncul di HP di bawah gambar) */}
            <div className="block lg:hidden my-2">
              <SidebarCard />
            </div>

            {/* Content sections */}
            <div className="space-y-6">
              
              {/* Overview */}
              <section className="space-y-3">
                <h2 className="text-base font-bold text-white">{t("detail.overview")}</h2>
                <p className="text-neutral-400 text-xs leading-relaxed">{loc(project.overview)}</p>
              </section>

              <div className="border-b border-dashed border-neutral-900" />

              {/* Features */}
              <section className="space-y-3">
                <h2 className="text-base font-bold text-white">{t("detail.features")}</h2>
                <p className="text-neutral-400 text-xs leading-relaxed mb-3">
                  {loc(project.fullDescription)}
                </p>
                <ul className="text-neutral-300 text-xs list-disc pl-5 space-y-1.5 leading-relaxed">
                  {loc(project.keyFeatures).map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </section>

              <div className="border-b border-dashed border-neutral-900" />

              {/* Challenges & Solutions */}
              <section className="space-y-3">
                <h2 className="text-base font-bold text-white">{t("detail.challenges")}</h2>
                <p className="text-neutral-400 text-xs leading-relaxed">{loc(project.challenges)}</p>
              </section>

              <div className="border-b border-dashed border-neutral-900" />

              {/* Lessons Learned */}
              <section className="space-y-3">
                <h2 className="text-base font-bold text-white">{t("detail.lessons")}</h2>
                <p className="text-neutral-400 text-xs leading-relaxed">{loc(project.lessons)}</p>
              </section>
            </div>
          </div>

          {/* Kolom Kanan: Sidebar Detail Spek (Hanya muncul di Desktop) */}
          <div className="hidden lg:block lg:col-span-1 lg:sticky lg:top-24 space-y-6">
            <SidebarCard />
          </div>

        </div>

        {/* Simple Inner Footer */}
        <footer className="border-t border-neutral-900/60 bg-transparent py-8 text-center text-[10px] font-mono text-neutral-600 mt-12">
          <div className="max-w-5xl mx-auto space-y-2">
            <div className="flex justify-center items-center space-x-2 text-neutral-500">
              <Terminal size={12} />
              <span>Rosyiq Nuril Hidayat &copy; {new Date().getFullYear()}</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
