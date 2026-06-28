"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Code2, Globe, Terminal } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [pathname]);

  const navItems = [
    { label: t("nav.home"), href: "/" },
    { label: t("nav.projects"), href: "/projects" },
    { label: t("nav.achievements"), href: "/achievements" },
    { label: t("nav.about"), href: "/about" },
    // { label: t("nav.guestbook"), href: "/guestbook" },
  ];

  return (
    <>
      {/* ── Top Sticky Navbar ── */}
      <header
        className={`fixed top-0 inset-x-0 z-50 h-14 transition-all duration-300 ${
          scrolled
            ? "bg-[#080c14]/90 backdrop-blur-xl border-b border-blue-900/20 shadow-lg shadow-black/30"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 h-full flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-7 h-7 flex items-center justify-center rounded-md bg-blue-600 group-hover:bg-blue-500 transition-colors">
              <Code2 size={14} className="text-white" />
            </div>
            <span className="font-mono text-sm font-bold text-white">
              rnh<span className="text-blue-400">.dev</span>
            </span>
          </Link>

          {/* Desktop nav links */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(({ label, href }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`relative px-3.5 py-1.5 text-sm rounded-lg transition-all duration-200 ${
                    active
                      ? "text-blue-300"
                      : "text-neutral-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {label}
                  {active && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-blue-500" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLanguage(language === "en" ? "id" : "en")}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-blue-500/20 bg-blue-500/5 hover:bg-blue-500/10 text-blue-300 hover:text-blue-200 text-xs font-mono font-bold transition-all cursor-pointer"
            >
              <Globe size={12} />
              {language.toUpperCase()}
            </button>

            {/* <button
              onClick={() => window.dispatchEvent(new Event("toggle-command-palette"))}
              className="hidden md:flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-800 hover:border-blue-500/30 bg-neutral-900/50 hover:bg-blue-500/5 text-neutral-500 hover:text-neutral-300 text-[10px] font-mono transition-all cursor-pointer"
            >
              <Terminal size={11} />
              <span>⌘K</span>
            </button> */}

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg border border-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-900 transition-all"
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm animate-fadeIn"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile drawer from bottom */}
      <div
        className={`md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#080c1e] border-t border-blue-900/30 rounded-t-2xl shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-10 h-1 rounded-full bg-neutral-700" />
        </div>

        <nav className="px-4 pb-4 space-y-1">
          {navItems.map(({ label, href }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? "bg-blue-600/15 text-blue-300 border border-blue-500/20"
                    : "text-neutral-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${active ? "bg-blue-500" : "bg-neutral-700"}`} />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="px-4 pb-8 border-t border-neutral-900/60 pt-3 flex items-center justify-between">
          <button
            onClick={() => setLanguage(language === "en" ? "id" : "en")}
            className="flex items-center gap-2 px-3 py-2 rounded-lg border border-blue-500/20 bg-blue-500/5 text-blue-300 text-xs font-mono font-bold transition-all cursor-pointer"
          >
            <Globe size={12} />
            {language === "en" ? "Switch to ID" : "Switch to EN"}
          </button>
          {/* <button
            onClick={() => { setIsOpen(false); window.dispatchEvent(new Event("toggle-command-palette")); }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-neutral-800 text-neutral-500 text-xs font-mono cursor-pointer"
          >
            <Terminal size={11} /> ⌘K
          </button> */}
        </div>
      </div>
    </>
  );
}
