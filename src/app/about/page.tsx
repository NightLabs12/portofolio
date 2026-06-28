"use client";

import React, { useState } from "react";
import Navbar from "../../components/Navbar";
import { workExperience, education } from "../../data/mockData";
import { Briefcase, GraduationCap, User, ChevronDown, ChevronUp, List, Lightbulb, Rocket } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const PageFooter = () => (
  <footer className="border-t border-neutral-900/40 py-10 text-center">
    <p className="text-[11px] font-mono text-neutral-700">
      Rosyiq Nuril Hidayat &copy; {new Date().getFullYear()}
    </p>
  </footer>
);

export default function AboutPage() {
  const { t, loc } = useLanguage();
  const [expandedJobs, setExpandedJobs] = useState<Record<number, boolean>>({});

  const toggle = (i: number) =>
    setExpandedJobs((prev) => ({ ...prev, [i]: !prev[i] }));

  return (
    <div className="min-h-screen bg-[#080c14] text-neutral-100 font-sans selection:bg-blue-500/30 selection:text-blue-200">
      <Navbar />

      <main className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 pt-24 pb-16 space-y-16">

        {/* About */}
        <section id="tentang-saya">
          <div className="flex items-center gap-2.5 mb-6 border-b border-neutral-900 pb-4">
            <div className="p-1.5 rounded-lg bg-blue-600/15 border border-blue-500/20">
              <User size={15} className="text-blue-400" />
            </div>
            <h1 className="text-xl font-bold text-white">{t("about.title")}</h1>
          </div>
          <p className="text-neutral-500 text-xs font-mono mb-5">{t("about.subtitle")}</p>
          <div className="glass rounded-2xl p-6 space-y-4">
            <div className="text-neutral-400 text-sm leading-relaxed space-y-3">
              <p>{t("about.bio1")}</p>
              <p>{t("about.bio2")}</p>
            </div>
            <div className="pt-3 border-t border-neutral-800/50 text-sm text-neutral-400">
              {t("about.signoff")}{" "}
              <span className="text-blue-400 font-semibold font-mono">Dayat</span>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="pengalaman">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="p-1.5 rounded-lg bg-blue-600/15 border border-blue-500/20">
              <Briefcase size={15} className="text-blue-400" />
            </div>
            <h2 className="text-xl font-bold text-white">{t("about.experience.title")}</h2>
          </div>
          <p className="text-neutral-500 text-xs font-mono mb-6 ml-9">{t("about.experience.subtitle")}</p>

          <div className="space-y-4">
            {workExperience.map((exp, idx) => {
              const open = !!expandedJobs[idx];
              return (
                <div key={idx} className="glass rounded-2xl overflow-hidden border border-neutral-800/40 hover:border-blue-500/20 transition-colors">
                  <div className="h-px w-full bg-gradient-to-r from-blue-700/40 via-blue-500/20 to-transparent" />
                  <div className="p-5 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold text-white">{loc(exp.role)}</p>
                        <p className="text-xs text-neutral-400 mt-0.5">
                          {exp.companyUrl ? (
                            <a href={exp.companyUrl} target="_blank" rel="noopener noreferrer"
                              className="text-blue-400 hover:underline">{exp.company}</a>
                          ) : exp.company}
                          {exp.type && (
                            <span className="ml-2 px-1.5 py-0.5 rounded text-[9px] bg-neutral-900 text-neutral-500 border border-neutral-800">
                              {loc(exp.type)}
                            </span>
                          )}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-mono bg-blue-950/60 text-blue-300 border border-blue-900/60">
                          {exp.period}
                        </span>
                        {exp.duration && (
                          <p className="text-[10px] text-neutral-600 font-mono mt-1">{loc(exp.duration)}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono text-neutral-600">{loc(exp.location)}</span>
                      <button onClick={() => toggle(idx)}
                        className="flex items-center gap-1 text-[11px] text-blue-400 hover:text-blue-300 transition-colors cursor-pointer">
                        {open ? t("about.experience.hideDetail") : t("about.experience.showDetail")}
                        {open ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
                      </button>
                    </div>

                    {open && (
                      <div className="pt-4 border-t border-neutral-800/50 space-y-4 animate-fadeIn">
                        {exp.details?.tasks && loc(exp.details.tasks).length > 0 && (
                          <div>
                            <p className="text-[10px] font-mono text-blue-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                              <List size={12} /> {t("about.experience.tasks")}
                            </p>
                            <ul className="space-y-1.5 text-xs text-neutral-400">
                              {loc(exp.details.tasks).map((task, i) => (
                                <li key={i} className="flex gap-2">
                                  <span className="text-blue-600 shrink-0">▸</span>{task}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          {exp.details?.learned && loc(exp.details.learned).length > 0 && (
                            <div>
                              <p className="text-[10px] font-mono text-blue-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                                <Lightbulb size={12} /> {t("about.experience.learned")}
                              </p>
                              <ul className="space-y-1.5 text-xs text-neutral-400">
                                {loc(exp.details.learned).map((l, i) => (
                                  <li key={i} className="flex gap-2">
                                    <span className="text-blue-600 shrink-0">▸</span>{l}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {exp.details?.impact && loc(exp.details.impact).length > 0 && (
                            <div>
                              <p className="text-[10px] font-mono text-blue-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                                <Rocket size={12} /> {t("about.experience.impact")}
                              </p>
                              <ul className="space-y-1.5 text-xs text-neutral-400">
                                {loc(exp.details.impact).map((imp, i) => (
                                  <li key={i} className="flex gap-2">
                                    <span className="text-blue-600 shrink-0">▸</span>{imp}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Education */}
        <section id="pendidikan">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="p-1.5 rounded-lg bg-blue-600/15 border border-blue-500/20">
              <GraduationCap size={15} className="text-blue-400" />
            </div>
            <h2 className="text-xl font-bold text-white">{t("about.education.title")}</h2>
          </div>
          <p className="text-neutral-500 text-xs font-mono mb-6 ml-9">{t("about.education.subtitle")}</p>

          <div className="space-y-4">
            {education.map((edu, idx) => (
              <div key={idx} className="glass rounded-2xl overflow-hidden border border-neutral-800/40">
                <div className="h-px w-full bg-gradient-to-r from-blue-700/40 via-blue-500/20 to-transparent" />
                <div className="p-5 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-white">{loc(edu.degree)}</p>
                      <p className="text-xs text-neutral-400 mt-0.5">{loc(edu.institution)}</p>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-mono bg-blue-950/60 text-blue-300 border border-blue-900/60 shrink-0">
                      {edu.period}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-neutral-800/40">
                    <span className="text-[10px] font-mono text-neutral-600">{loc(edu.location)}</span>
                    {edu.gpa && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono text-blue-400 bg-blue-500/8 border border-blue-500/15">
                        {t("about.gpa")}: {edu.gpa}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <PageFooter />
      </main>
    </div>
  );
}
