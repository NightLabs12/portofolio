"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "id";

interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  loc: <T>(field: { en: T; id: T } | T) => T;
}

const translations = {
  en: {
    // Navbar
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.about": "About",
    "nav.guestbook": "Guestbook",
    "nav.achievements": "Trainings",
    "nav.status": "status",
    "nav.location": "location",
    "nav.googleLogin": "Google Login",
    "nav.commandPalette": "Command Palette",

    // Hero
    "hero.title1": "Fullstack Developer",
    "hero.title2": "data-driven",
    "hero.stats.projects.label": "Completed Projects",
    "hero.stats.projects.sub": "web & mobile",
    "hero.stats.experience.label": "Experience",
    "hero.stats.experience.sub": "years",
    "hero.btn.projects": "View Projects",
    "hero.skills.title": "Core Skills",
    
    // Achievements Page
    "achievements.title": "Trainings",
    "achievements.subtitle": "A collection of training certificates and badges I've earned throughout my professional and academic journey.",
    "achievements.search": "Search certificates...",
    "achievements.filter.type": "Filter by Type",
    "achievements.filter.category": "Filter by Category",
    "achievements.total": "Total",
    "achievements.issued": "Issued on",
    "achievements.credential": "Credential ID",
    "achievements.empty": "No trainings match the selected filter criteria.",
    

    // Projects Page
    "projects.title": "Projects",
    "projects.subtitle": "A showcase of both private and open-source projects I’ve built or contributed to.",
    "projects.filter.type": "Type:",
    "projects.filter.category": "Category:",
    "projects.empty": "No projects match the selected filter criteria.",
    
    // Project Detail Page
    "detail.back": "Back",
    "detail.views": "views",
    "detail.share": "Share",
    "detail.linkCopied": "Link Copied",
    "detail.overview": "Overview",
    "detail.techStack": "Tech Stack",
    "detail.features": "Features",
    "detail.challenges": "Challenges & Solutions",
    "detail.lessons": "Lessons Learned",
    "detail.liveDemo": "Open Live Demo",
    "detail.sourceCode": "Source Code",
    "detail.demoNote": "This live demo runs on a personal VPS over plain HTTP.",
    
    // General
    "available": "Available for freelance & full-time positions",
    "location": "Pamekasan, East Java, Indonesia",
    
    // About
    "about.title": "About",
    "about.subtitle": "A brief introduction about who I am.",
    "about.bio1": "Hello! I am Rosyiq Nuril Hidayat, S.Kom, a dedicated Fullstack Developer who is always enthusiastic about learning new technologies and continuously expanding my skillset. I specialize in modern web architecture and cross-platform mobile apps with primary expertise in Laravel, Flutter, and PostgreSQL/MySQL.",
    "about.bio2": "Throughout my career, I have actively contributed to designing ERP systems for various client companies and maintaining APIs. I always prioritize well-structured code quality, optimal database query performance, and user-friendly visual designs.",
    "about.signoff": "Warm regards,",
    
    "about.experience.title": "Career",
    "about.experience.subtitle": "My professional journey.",
    "about.experience.showDetail": "Show details",
    "about.experience.hideDetail": "Hide details",
    "about.experience.tasks": "Tasks",
    "about.experience.learned": "What I learned",
    "about.experience.impact": "Impact",
    
    "about.education.title": "Education",
    "about.education.subtitle": "My educational journey.",
    "about.gpa": "GPA",
  },
  id: {
    // Navbar
    "nav.home": "Beranda",
    "nav.projects": "Proyek",
    "nav.about": "Tentang",
    "nav.guestbook": "Buku Tamu",
    "nav.achievements": "Pelatihan",
    "nav.status": "status",
    "nav.location": "lokasi",
    "nav.googleLogin": "Masuk Google",
    "nav.commandPalette": "Palet Perintah",

    // Hero
    "hero.title1": "Fullstack Developer",
    "hero.title2": "berbasis data",
    "hero.stats.projects.label": "Proyek Selesai",
    "hero.stats.projects.sub": "web & mobile",
    "hero.stats.experience.label": "Pengalaman",
    "hero.stats.experience.sub": "tahun",
    "hero.btn.projects": "Lihat Proyek",
    "hero.skills.title": "Kemampuan Utama",
    
    // Achievements Page
    "achievements.title": "Pelatihan",
    "achievements.subtitle": "Koleksi sertifikat pelatihan dan lencana yang telah saya raih sepanjang perjalanan profesional dan akademik saya.",
    "achievements.search": "Cari sertifikat...",
    "achievements.filter.type": "Filter berdasarkan Tipe",
    "achievements.filter.category": "Filter berdasarkan Kategori",
    "achievements.total": "Total",
    "achievements.issued": "Diterbitkan pada",
    "achievements.credential": "ID Kredensial",
    "achievements.empty": "Tidak ada pelatihan yang sesuai dengan kriteria filter.",

    
    // Projects Page
    "projects.title": "Proyek",
    "projects.subtitle": "Galeri proyek pribadi dan open-source yang telah saya bangun atau kontribusikan.",
    "projects.filter.type": "Tipe:",
    "projects.filter.category": "Kategori:",
    "projects.empty": "Tidak ada proyek yang sesuai dengan kriteria filter terpilih.",
    
    // Project Detail Page
    "detail.back": "Kembali",
    "detail.views": "dilihat",
    "detail.share": "Bagikan",
    "detail.linkCopied": "Tautan Disalin",
    "detail.overview": "Ringkasan",
    "detail.techStack": "Teknologi",
    "detail.features": "Fitur Utama",
    "detail.challenges": "Tantangan & Solusi",
    "detail.lessons": "Pelajaran yang Didapat",
    "detail.liveDemo": "Buka Demo Langsung",
    "detail.sourceCode": "Kode Sumber",
    "detail.demoNote": "Demo ini berjalan di VPS pribadi melalui HTTP biasa.",
    
    // General
    "available": "Tersedia untuk posisi freelance & full-time",
    "location": "Pamekasan, Jawa Timur, Indonesia",
    
    // About
    "about.title": "Tentang",
    "about.subtitle": "Pengenalan singkat mengenai siapa saya.",
    "about.bio1": "Halo! Saya Rosyiq Nuril Hidayat, S.Kom, seorang Fullstack Developer yang selalu antusias mempelajari teknologi baru dan terus memperluas keahlian saya. Saya memiliki spesialisasi dalam arsitektur web modern dan aplikasi seluler lintas platform dengan keahlian utama di Laravel, Flutter, dan PostgreSQL/MySQL.",
    "about.bio2": "Selama berkarir, saya telah berkontribusi aktif dalam merancang sistem ERP untuk berbagai perusahaan klien dan memelihara REST API. Saya selalu memprioritaskan kualitas kode yang terstruktur, kinerja query basis data yang optimal, serta desain visual yang ramah pengguna.",
    "about.signoff": "Salam hangat,",
    
    "about.experience.title": "Karier",
    "about.experience.subtitle": "Perjalanan profesional saya.",
    "about.experience.showDetail": "Tampilkan detail",
    "about.experience.hideDetail": "Sembunyikan detail",
    "about.experience.tasks": "Tugas",
    "about.experience.learned": "Apa yang saya pelajari",
    "about.experience.impact": "Dampak",
    
    "about.education.title": "Pendidikan",
    "about.education.subtitle": "Perjalanan pendidikan saya.",
    "about.gpa": "IPK",
  }
};

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("portfolio-lang") as Language;
    if (saved === "en" || saved === "id") {
      setLanguageState(saved);
    }
    setMounted(true);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("portfolio-lang", lang);
  };

  const t = (key: string): string => {
    const langDict = translations[language] || translations.en;
    return (langDict as any)[key] || key;
  };

  const loc = <T,>(field: { en: T; id: T } | T): T => {
    if (field && typeof field === "object" && "en" in field && "id" in field) {
      return (field as any)[language];
    }
    return field as T;
  };

  // Avoid hydration mismatch by rendering children only after mounting client-side
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, loc }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
