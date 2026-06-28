"use client";

import React, { useState, useEffect, useRef } from "react";
import { Search, Layout, User, MessageSquare, Home, Globe, Copy, Check, Terminal, Award } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLanguage } from "../context/LanguageContext";
import { projects } from "../data/mockData";

interface PaletteItem {
  id: string;
  category: "navigation" | "actions" | "projects";
  label: { en: string; id: string };
  shortcut?: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
  action: () => void;
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  
  const { language, setLanguage, t } = useLanguage();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Dispatch custom event to close the mobile menu if open
  const closeMobileMenu = () => {
    // optional helper
  };

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.origin);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const items: PaletteItem[] = [
    // Navigation
    {
      id: "nav-home",
      category: "navigation",
      label: { en: "Go to Home", id: "Buka Beranda" },
      shortcut: "G H",
      icon: Home,
      action: () => {
        router.push("/");
        setIsOpen(false);
      },
    },
    {
      id: "nav-projects",
      category: "navigation",
      label: { en: "Go to Projects", id: "Buka Halaman Proyek" },
      shortcut: "G P",
      icon: Layout,
      action: () => {
        router.push("/projects");
        setIsOpen(false);
      },
    },
    {
      id: "nav-achievements",
      category: "navigation",
      label: { en: "Go to Achievements", id: "Buka Halaman Pencapaian" },
      shortcut: "G C",
      icon: Award,
      action: () => {
        router.push("/achievements");
        setIsOpen(false);
      },
    },
    {
      id: "nav-about",
      category: "navigation",
      label: { en: "Go to About", id: "Buka Halaman Tentang" },
      shortcut: "G A",
      icon: User,
      action: () => {
        router.push("/about");
        setIsOpen(false);
      },
    },
    {
      id: "nav-guestbook",
      category: "navigation",
      label: { en: "Go to Guestbook", id: "Buka Buku Tamu" },
      shortcut: "G G",
      icon: MessageSquare,
      action: () => {
        router.push("/guestbook");
        setIsOpen(false);
      },
    },
    // Actions
    {
      id: "act-lang-id",
      category: "actions",
      label: { en: "Switch language to Indonesian", id: "Ubah bahasa ke Bahasa Indonesia" },
      shortcut: "L I",
      icon: Globe,
      action: () => {
        setLanguage("id");
        setIsOpen(false);
      },
    },
    {
      id: "act-lang-en",
      category: "actions",
      label: { en: "Switch language to English", id: "Ubah bahasa ke Bahasa Inggris" },
      shortcut: "L E",
      icon: Globe,
      action: () => {
        setLanguage("en");
        setIsOpen(false);
      },
    },
    {
      id: "act-copy-link",
      category: "actions",
      label: { en: "Copy Portfolio Link", id: "Salin Tautan Portofolio" },
      shortcut: "C L",
      icon: copied ? Check : Copy,
      action: handleCopyLink,
    },
    // Projects (Dynamically populated)
    ...projects.map((p) => ({
      id: `proj-${p.slug}`,
      category: "projects" as const,
      label: {
        en: `View project: ${p.title}`,
        id: `Lihat proyek: ${p.title}`,
      },
      icon: Terminal,
      action: () => {
        router.push(`/projects/${p.slug}`);
        setIsOpen(false);
      },
    })),
  ];

  // Listen to keyboard and toggle events
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleToggleEvent = () => {
      setIsOpen((prev) => !prev);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("toggle-command-palette", handleToggleEvent);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("toggle-command-palette", handleToggleEvent);
    };
  }, []);

  // Reset search and focus input when opened
  useEffect(() => {
    if (isOpen) {
      setSearch("");
      setFocusedIndex(0);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Filter items
  const filteredItems = items.filter((item) => {
    const query = search.toLowerCase();
    const labelText = (language === "id" ? item.label.id : item.label.en).toLowerCase();
    return labelText.includes(query) || item.category.includes(query);
  });

  // Handle keyboard navigation within the list
  useEffect(() => {
    setFocusedIndex(0);
  }, [search]);

  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen || filteredItems.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setFocusedIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setFocusedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filteredItems[focusedIndex]?.action();
    }
  };

  // Scroll active item into view
  useEffect(() => {
    if (listRef.current) {
      const activeEl = listRef.current.querySelector('[data-active="true"]');
      if (activeEl) {
        activeEl.scrollIntoView({ block: "nearest" });
      }
    }
  }, [focusedIndex]);

  if (!isOpen) return null;

  const categories = [
    { type: "navigation", title: language === "id" ? "Navigasi" : "Navigation" },
    { type: "actions", title: language === "id" ? "Aksi" : "Actions" },
    { type: "projects", title: language === "id" ? "Proyek" : "Projects" },
  ];

  return (
    <div
      onClick={() => setIsOpen(false)}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-start justify-center pt-[15vh] px-4 animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-neutral-900/90 border border-neutral-800 rounded-2xl w-full max-w-lg shadow-2xl shadow-black/90 overflow-hidden flex flex-col max-h-[60vh] backdrop-blur-xl animate-fadeIn"
      >
        {/* Search Input Area */}
        <div className="relative flex items-center px-4 border-b border-neutral-800/80">
          <Search size={18} className="text-neutral-500 mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleListKeyDown}
            placeholder={
              language === "id"
                ? "Ketik perintah atau cari proyek..."
                : "Type a command or search projects..."
            }
            className="w-full bg-transparent text-neutral-100 placeholder-neutral-500 py-4 outline-none border-none text-sm font-sans"
          />
          <kbd className="text-[10px] bg-neutral-800 text-neutral-400 px-2 py-0.5 rounded border border-neutral-700 font-mono select-none">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div
          ref={listRef}
          className="overflow-y-auto p-2 custom-scrollbar flex-grow divide-y divide-neutral-900/40"
        >
          {filteredItems.length === 0 ? (
            <div className="text-center py-8 text-neutral-500 text-xs font-mono">
              {language === "id" ? "Tidak ada hasil ditemukan." : "No results found."}
            </div>
          ) : (
            categories.map((cat) => {
              const catItems = filteredItems.filter((i) => i.category === cat.type);
              if (catItems.length === 0) return null;

              return (
                <div key={cat.type} className="py-2 first:pt-1 last:pb-1">
                  {/* Category Title */}
                  <div className="text-[10px] font-bold font-mono tracking-wider text-neutral-500 px-3 py-1.5 uppercase">
                    {cat.title}
                  </div>
                  
                  {/* Category Items */}
                  <div className="space-y-0.5">
                    {catItems.map((item) => {
                      const absoluteIndex = filteredItems.indexOf(item);
                      const isFocused = absoluteIndex === focusedIndex;
                      const Icon = item.icon;
                      
                      return (
                        <button
                          key={item.id}
                          data-active={isFocused}
                          onClick={item.action}
                          onMouseEnter={() => setFocusedIndex(absoluteIndex)}
                          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-all ${
                            isFocused
                              ? "bg-indigo-600/10 text-indigo-400 border-l-2 border-indigo-500 font-medium"
                              : "text-neutral-400 hover:bg-neutral-800/40 hover:text-neutral-200"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <Icon size={15} className={isFocused ? "text-indigo-400" : "text-neutral-500"} />
                            <span className="text-xs font-sans">
                              {language === "id" ? item.label.id : item.label.en}
                            </span>
                          </div>
                          {item.shortcut && (
                            <kbd className="text-[8px] font-mono opacity-50 px-1.5 py-0.5 rounded bg-neutral-950 border border-neutral-800">
                              {item.shortcut}
                            </kbd>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
