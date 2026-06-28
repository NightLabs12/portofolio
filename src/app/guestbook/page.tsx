"use client";

import React from "react";
import Navbar from "../../components/Navbar";
import Guestbook from "../../components/Guestbook";

export default function GuestbookPage() {
  return (
    <div className="min-h-screen bg-[#080c14] text-neutral-100 font-sans selection:bg-blue-500/30 selection:text-blue-200">
      <Navbar />
      <main className="max-w-3xl mx-auto px-6 sm:px-8 lg:px-12 pt-24 pb-16">
        <Guestbook />
        <footer className="border-t border-neutral-900/40 py-10 text-center mt-12">
          <p className="text-[11px] font-mono text-neutral-700">
            Rosyiq Nuril Hidayat &copy; {new Date().getFullYear()}
          </p>
        </footer>
      </main>
    </div>
  );
}
