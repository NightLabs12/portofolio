"use client";

import React, { useState, useEffect } from "react";
import { initialGuestbook, GuestbookEntry } from "../data/mockData";
import { Send, MessageSquare, User, Calendar, Database } from "lucide-react";

export default function Guestbook() {
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Load initial guestbook entries from local storage or mockData
  useEffect(() => {
    const saved = localStorage.getItem("guestbook_entries");
    if (saved) {
      try {
        setEntries(JSON.parse(saved));
      } catch (e) {
        setEntries(initialGuestbook);
      }
    } else {
      setEntries(initialGuestbook);
      localStorage.setItem("guestbook_entries", JSON.stringify(initialGuestbook));
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setFeedback({ type: "error", text: "Nama dan pesan tidak boleh kosong!" });
      return;
    }

    setLoading(true);

    // Simulate API / DB network delay
    setTimeout(() => {
      const newEntry: GuestbookEntry = {
        id: "g_" + Date.now(),
        name: name.trim(),
        message: message.trim(),
        createdAt: new Date().toISOString(),
        avatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(name.trim())}`
      };

      const updated = [newEntry, ...entries];
      setEntries(updated);
      localStorage.setItem("guestbook_entries", JSON.stringify(updated));

      setName("");
      setMessage("");
      setLoading(false);
      setFeedback({ type: "success", text: "Komentar berhasil ditambahkan ke database (view langsung)!" });

      // Clear feedback after 3 seconds
      setTimeout(() => setFeedback(null), 3000);
    }, 800);
  };

  const formatDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (e) {
      return "Baru saja";
    }
  };

  return (
    <section id="buku-tamu" className="py-20 bg-neutral-950 border-t border-neutral-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-sm font-mono text-indigo-400 uppercase tracking-widest flex items-center justify-center gap-2">
            <MessageSquare size={16} /> Buku Tamu Interaktif
          </h2>
          <p className="text-3xl font-bold text-white tracking-tight">
            Tinggalkan Pesan Anda
          </p>
          <p className="text-neutral-400 text-sm">
            Tulis pesan Anda untuk disimulasikan ke dalam database state lokal. Fitur ini dirancang siap dihubungkan ke PostgreSQL/MongoDB kapan saja.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Guestbook Form */}
          <div className="lg:col-span-5 bg-neutral-900 border border-neutral-800 p-6 rounded-2xl space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Isi Buku Tamu</h3>
              <div className="flex items-center space-x-1.5 text-xs text-amber-500 font-mono">
                <Database size={14} />
                <span>Local DB Mode</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-neutral-400 uppercase mb-2">Nama</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 text-neutral-500" size={16} />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama Anda"
                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-neutral-600 outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-400 uppercase mb-2">Pesan</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Komentar atau saran Anda..."
                  rows={4}
                  className="w-full bg-neutral-950 border border-neutral-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl p-3 text-sm text-white placeholder-neutral-600 outline-none transition-all resize-none"
                />
              </div>

              {feedback && (
                <div
                  className={`p-3 rounded-lg text-xs font-mono ${
                    feedback.type === "success"
                      ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
                      : "bg-rose-500/10 border border-rose-500/20 text-rose-400"
                  }`}
                >
                  {feedback.text}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-neutral-800 text-sm font-semibold text-white rounded-xl transition-all font-mono"
              >
                {loading ? (
                  <span className="flex items-center space-x-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Menyimpan ke DB...</span>
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-1.5">
                    Kirim Pesan <Send size={14} />
                  </span>
                )}
              </button>
            </form>
          </div>

          {/* Guestbook List */}
          <div className="lg:col-span-7 space-y-4 max-h-[460px] overflow-y-auto pr-2 custom-scrollbar">
            {entries.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-neutral-800 rounded-2xl text-neutral-500 font-mono text-sm">
                Belum ada pesan. Jadilah yang pertama mengisi!
              </div>
            ) : (
              entries.map((entry) => (
                <div
                  key={entry.id}
                  className="p-5 bg-neutral-900/60 border border-neutral-900 rounded-2xl hover:border-neutral-800 transition-all flex items-start space-x-4"
                >
                  <img
                    src={entry.avatar}
                    alt={entry.name}
                    className="w-10 h-10 rounded-full bg-neutral-800 border border-neutral-700/50 shrink-0"
                  />
                  <div className="space-y-1.5 flex-grow">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white text-sm">{entry.name}</span>
                      <span className="text-[10px] font-mono text-neutral-500 flex items-center">
                        <Calendar size={10} className="mr-1" />
                        {formatDate(entry.createdAt)}
                      </span>
                    </div>
                    <p className="text-neutral-300 text-sm leading-relaxed whitespace-pre-wrap">
                      {entry.message}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
