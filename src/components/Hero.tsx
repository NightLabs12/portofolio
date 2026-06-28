"use client";

import React, { useState, useEffect } from "react";
import { profile } from "../data/mockData";
import { Mail, MapPin, ArrowRight, Sparkles } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width={18} height={18} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" width={18} height={18} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const skills = [
  { name: "Laravel (PHP)",  color: "#fb503b" },
  { name: "Flutter / Dart", color: "#54c5f8" },
  { name: "PostgreSQL",     color: "#336791" },
  { name: "MySQL",          color: "#00758f" },
  { name: "JavaScript",     color: "#f7df1e" },
  { name: "Git & GitHub",   color: "#f05032" },
];

export default function Hero() {
  const [currentTime, setCurrentTime] = useState("");
  const { loc, t } = useLanguage();

  const stats = [
    { label: t("hero.stats.projects.label"), value: "12+", sub: t("hero.stats.projects.sub") },
    { label: t("hero.stats.experience.label"), value: "3+",  sub: t("hero.stats.experience.sub") },
  ];

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("id-ID", {
          hour: "2-digit", minute: "2-digit", second: "2-digit",
          timeZone: "Asia/Jakarta",
        }) + " WIB"
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-24 sm:pt-20 lg:pt-14 pb-20 overflow-hidden">
      {/* Glow blobs */}
      <div className="absolute top-1/4 -left-40 w-80 h-80 rounded-full bg-blue-700/15 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-96 h-96 rounded-full bg-blue-900/10 blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ── Kiri: info utama ── */}
          <div className="space-y-8">

            {/* Avatar + status */}
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <div className="w-14 h-14 rounded-xl overflow-hidden border border-blue-500/30 shadow-lg shadow-blue-900/30">
                  <img
                    src="/images/profile.jpg"
                    alt={profile.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="absolute -bottom-1 -right-1 flex h-3.5 w-3.5 items-center justify-center">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 border-2 border-[#080c14]" />
                </span>
              </div>
              <div>
                <p className="text-sm font-semibold text-white flex items-center gap-1.5">
                  {profile.name} <Sparkles size={12} className="text-blue-400" />
                </p>
                <p className="text-xs text-neutral-500 font-mono mt-0.5">{loc(profile.status)}</p>
              </div>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1] text-white">
                {t("hero.title1")}<br />
                <span className="text-gradient-blue">{t("hero.title2")}</span>
              </h1>
              <p className="text-neutral-400 text-base leading-relaxed max-w-lg">
                {loc(profile.bio)}
              </p>
            </div>

            {/* Location & time */}
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-neutral-500 font-mono">
              <span className="flex items-center gap-1.5">
                <MapPin size={12} className="text-blue-400" />
                {loc(profile.location)}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                {currentTime || "WIB..."}
              </span>
            </div>

            {/* Stats */}
            {/* <div className="flex flex-wrap gap-3">
              {stats.map((s) => (
                <div key={s.label} className="glass-blue rounded-xl px-4 py-3 text-center min-w-[90px]">
                  <p className="text-lg font-bold text-blue-300 font-mono">{s.value}</p>
                  <p className="text-[10px] text-neutral-400 mt-0.5">{s.label}</p>
                  <p className="text-[9px] text-neutral-600 font-mono">{s.sub}</p>
                </div>
              ))}
            </div> */}

            {/* CTA */}
            <div className="flex flex-wrap gap-3">
              <a
                href="/projects"
                className="group inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-blue-700/25"
              >
                {t("hero.btn.projects")}
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </a>
              <div className="flex items-center gap-2">
                <a href={profile.socials.github} target="_blank" rel="noopener noreferrer"
                  className="p-2.5 rounded-xl border border-neutral-800 text-neutral-400 hover:text-white hover:border-blue-500/40 hover:bg-blue-500/5 transition-all">
                  <GithubIcon />
                </a>
                <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer"
                  className="p-2.5 rounded-xl border border-neutral-800 text-neutral-400 hover:text-white hover:border-blue-500/40 hover:bg-blue-500/5 transition-all">
                  <LinkedinIcon />
                </a>
                <a href={`mailto:${profile.socials.email}`}
                  className="p-2.5 rounded-xl border border-neutral-800 text-neutral-400 hover:text-white hover:border-blue-500/40 hover:bg-blue-500/5 transition-all">
                  <Mail size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* ── Kanan: Skill Showcase ── */}
          <div className="relative">
            <div className="absolute inset-0 rounded-3xl bg-blue-600/8 blur-2xl scale-105 pointer-events-none" />

            <div className="relative glass rounded-3xl p-7 border border-blue-900/30 shadow-2xl shadow-black/40">
              {/* Header card */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-[10px] font-mono text-blue-400 tracking-widest uppercase mb-1">Tech Stack</p>
                  <h3 className="text-sm font-semibold text-white">{t("hero.skills.title")}</h3>
                </div>
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
                  <div className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                </div>
              </div>

              {/* Skill grid badges */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="relative group/skill overflow-hidden rounded-xl border border-neutral-800/80 bg-neutral-950/40 p-3 transition-all duration-300 hover:border-blue-500/30 hover:bg-blue-950/10 hover:shadow-lg hover:shadow-blue-950/20"
                  >
                    <div
                      className="absolute top-0 left-0 w-full h-[2px] opacity-0 group-hover/skill:opacity-100 transition-opacity duration-300"
                      style={{ backgroundColor: skill.color }}
                    />
                    <div className="flex items-center gap-2">
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{
                          backgroundColor: skill.color,
                          boxShadow: `0 0 8px ${skill.color}`,
                        }}
                      />
                      <span className="text-xs font-semibold text-neutral-300 group-hover/skill:text-white transition-colors">
                        {skill.name}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* <div className="border-t border-neutral-800/60 my-5" /> */}

              {/* Current activity */}
              {/* <div className="space-y-2.5">
                <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Aktivitas Sekarang</p>
                <div className="flex items-start gap-3 p-3 rounded-xl bg-blue-600/5 border border-blue-500/10">
                  <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-1 animate-pulse" />
                  <div>
                    <p className="text-xs font-semibold text-neutral-200">Mengembangkan inspira-mjk-app-fe</p>
                    <p className="text-[10px] text-neutral-500 font-mono mt-0.5">Flutter · ERP System · 42 files changed</p>
                  </div>
                </div>
              </div> */}

              {/* Open to Work badge */}
              <div className="absolute -top-3.5 -right-3.5 bg-emerald-600 text-white text-xs font-mono font-bold px-3.5 py-1.5 rounded-full border-2 border-[#080c14] shadow-lg flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
                Open to Work
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
