"use client";

import React, { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import { achievements, Achievement } from "../../data/mockData";
import { Search, Award, ExternalLink, X, Copy, Check, ChevronDown, Eye, FileText } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const PageFooter = () => (
  <footer className="border-t border-neutral-900/40 py-10 text-center">
    <p className="text-[11px] font-mono text-neutral-700">
      Rosyiq Nuril Hidayat &copy; {new Date().getFullYear()}
    </p>
  </footer>
);

export default function AchievementsPage() {
  const { t, loc, language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isTypeOpen, setIsTypeOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [activeCertificate, setActiveCertificate] = useState<Achievement | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const types = ["All", ...Array.from(new Set(achievements.map((a) => a.category)))];
  const categories = ["All", ...Array.from(new Set(achievements.flatMap((a) => a.tags)))];

  const filtered = achievements.filter((a) => {
    const matchSearch =
      loc(a.title).toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.issuer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.credentialId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchType = selectedType === "All" || a.category === selectedType;
    const matchCat = selectedCategory === "All" || a.tags.includes(selectedCategory);
    return matchSearch && matchType && matchCat;
  });

  const handleCopyId = (certId: string, credentialId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(credentialId);
    setCopiedId(certId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setActiveCertificate(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = () => { setIsTypeOpen(false); setIsCategoryOpen(false); };
    if (isTypeOpen || isCategoryOpen) document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, [isTypeOpen, isCategoryOpen]);

  return (
    <div className="min-h-screen bg-[#080c14] text-neutral-100 font-sans selection:bg-blue-500/30 selection:text-blue-200">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 pt-24 pb-16 space-y-8">

        {/* Header */}
        <div className="border-b border-neutral-900/60 pb-8">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="p-1.5 rounded-lg bg-blue-600/15 border border-blue-500/20">
              <Award size={15} className="text-blue-400" />
            </div>
            <h1 className="text-2xl font-bold text-white">{t("achievements.title")}</h1>
          </div>
          <p className="text-neutral-500 text-sm max-w-2xl leading-relaxed">{t("achievements.subtitle")}</p>
        </div>

        {/* Search + Filters */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="relative flex items-center w-full sm:w-80 glass rounded-xl px-3.5 py-2 border border-neutral-800/60 focus-within:border-blue-500/30 transition-colors">
            <Search size={14} className="text-neutral-600 mr-2.5 shrink-0" />
            <input
              type="text"
              placeholder={t("achievements.search")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-xs text-neutral-200 outline-none placeholder-neutral-600 font-sans"
            />
          </div>

          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            {/* Type dropdown */}
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => { setIsTypeOpen(!isTypeOpen); setIsCategoryOpen(false); }}
                className="flex items-center gap-2 px-3.5 py-2 glass border border-neutral-800/60 hover:border-blue-500/20 rounded-xl text-xs text-neutral-300 cursor-pointer font-medium min-w-[140px]">
                <span className="truncate">
                  {selectedType === "All" ? (language === "id" ? "Filter Tipe" : "Filter by Type") : selectedType}
                </span>
                <ChevronDown size={13} className={`text-neutral-500 ml-auto transition-transform ${isTypeOpen ? "rotate-180" : ""}`} />
              </button>
              {isTypeOpen && (
                <div className="absolute left-0 right-0 mt-1.5 z-20 bg-neutral-900 border border-neutral-800 rounded-xl shadow-xl p-1 animate-slideDown">
                  {types.map((type) => (
                    <button key={type} onClick={() => { setSelectedType(type); setIsTypeOpen(false); }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                        selectedType === type ? "bg-blue-600/10 text-blue-400 font-medium" : "text-neutral-400 hover:bg-neutral-800/60 hover:text-neutral-200"
                      }`}>
                      {type === "All" ? (language === "id" ? "Semua Tipe" : "All Types") : type}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Category dropdown */}
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => { setIsCategoryOpen(!isCategoryOpen); setIsTypeOpen(false); }}
                className="flex items-center gap-2 px-3.5 py-2 glass border border-neutral-800/60 hover:border-blue-500/20 rounded-xl text-xs text-neutral-300 cursor-pointer font-medium min-w-[150px]">
                <span className="truncate">
                  {selectedCategory === "All" ? (language === "id" ? "Filter Kategori" : "Filter by Category") : selectedCategory}
                </span>
                <ChevronDown size={13} className={`text-neutral-500 ml-auto transition-transform ${isCategoryOpen ? "rotate-180" : ""}`} />
              </button>
              {isCategoryOpen && (
                <div className="absolute left-0 right-0 mt-1.5 z-20 bg-neutral-900 border border-neutral-800 rounded-xl shadow-xl p-1 max-h-48 overflow-y-auto custom-scrollbar animate-slideDown">
                  {categories.map((cat) => (
                    <button key={cat} onClick={() => { setSelectedCategory(cat); setIsCategoryOpen(false); }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                        selectedCategory === cat ? "bg-blue-600/10 text-blue-400 font-medium" : "text-neutral-400 hover:bg-neutral-800/60 hover:text-neutral-200"
                      }`}>
                      {cat === "All" ? (language === "id" ? "Semua Kategori" : "All Categories") : cat}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <p className="text-xs font-mono text-neutral-600">{t("achievements.total")}: {filtered.length}</p>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="py-20 text-center border border-dashed border-neutral-800 rounded-2xl">
            <p className="text-sm text-neutral-600 font-mono">{t("achievements.empty")}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((ach) => (
              <div key={ach.id} onClick={() => setActiveCertificate(ach)}
                className="group glass border border-neutral-800/40 hover:border-blue-500/20 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-blue-900/10">
                {/* Thumbnail */}
                <div className="relative aspect-[4/3] bg-neutral-950 border-b border-neutral-800/40 overflow-hidden">
                  {ach.image.endsWith('.pdf') ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-neutral-900/50 group-hover:scale-[1.03] transition-all duration-500">
                      <FileText size={48} className="text-neutral-700 mb-2" />
                      <span className="text-xs font-mono text-neutral-500">PDF Document</span>
                    </div>
                  ) : (
                    <img src={ach.image} alt={loc(ach.title)}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-all duration-500" />
                  )}
                  <div className="absolute inset-0 bg-neutral-950/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                    <div className="p-2.5 rounded-full bg-neutral-900/90 border border-neutral-700 text-blue-400">
                      <Eye size={16} />
                    </div>
                  </div>
                </div>
                {/* Content */}
                <div className="p-4 space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-mono text-neutral-600">
                    <span>{ach.issuer}</span>
                    <span className="px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-blue-400 text-[9px]">
                      {ach.category}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-neutral-200 group-hover:text-blue-300 transition-colors line-clamp-2 leading-snug">
                    {loc(ach.title)}
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-neutral-800/40">
                    <span className="text-[10px] font-mono text-neutral-600">{loc(ach.issuedDate)}</span>
                    <div className="flex items-center gap-2">
                      <button onClick={(e) => handleCopyId(ach.id, ach.credentialId, e)}
                        className="text-neutral-600 hover:text-neutral-300 transition-colors p-1" title="Copy Credential ID">
                        {copiedId === ach.id ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                      </button>
                      <a href={ach.credentialUrl} target="_blank" rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-[9px] font-mono text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-0.5">
                        Verify <ExternalLink size={9} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <PageFooter />
      </main>

      {/* Modal */}
      {activeCertificate && (
        <div onClick={() => setActiveCertificate(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[#080c1e] border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl">
            <button onClick={() => setActiveCertificate(null)}
              className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-neutral-900/80 text-neutral-400 hover:text-white border border-neutral-800 transition-colors cursor-pointer">
              <X size={14} />
            </button>
            <div className="aspect-[16/9] bg-neutral-950 border-b border-neutral-800 flex items-center justify-center overflow-hidden relative">
              {activeCertificate.image.endsWith('.pdf') ? (
                <iframe src={activeCertificate.image} className="w-full h-full border-none" title={loc(activeCertificate.title)} />
              ) : (
                <img src={activeCertificate.image} alt={loc(activeCertificate.title)}
                  className="max-w-full max-h-full object-contain" />
              )}
            </div>
            <div className="p-5 space-y-4">
              <div>
                <p className="text-[10px] font-mono text-blue-400 mb-1">
                  {activeCertificate.issuer} · {activeCertificate.category}
                </p>
                <h3 className="text-base font-bold text-white">{loc(activeCertificate.title)}</h3>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs font-mono bg-neutral-900/40 p-3 rounded-xl border border-neutral-800/60">
                <div>
                  <p className="text-[9px] text-neutral-600 uppercase tracking-wider mb-1">{t("achievements.issued")}</p>
                  <p className="text-neutral-200">{loc(activeCertificate.issuedDate)}</p>
                </div>
                <div>
                  <p className="text-[9px] text-neutral-600 uppercase tracking-wider mb-1">{t("achievements.credential")}</p>
                  <p className="text-neutral-200 truncate">{activeCertificate.credentialId}</p>
                </div>
              </div>
              <div className="flex gap-2 pt-1">
                <a href={activeCertificate.credentialUrl} target="_blank" rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl transition-colors">
                  Verify Certificate <ExternalLink size={11} />
                </a>
                <button onClick={() => handleCopyUrl(activeCertificate.credentialUrl)}
                  className="flex items-center gap-2 py-2.5 px-4 border border-neutral-700 text-neutral-300 hover:text-white text-xs rounded-xl transition-colors cursor-pointer">
                  {copiedLink ? <><Check size={11} className="text-emerald-400" /> Disalin</> : <><Copy size={11} /> Salin Link</>}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
