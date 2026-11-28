export interface Project {
  id: string;
  slug: string;
  title: string;
  description: { en: string; id: string } | string;
  fullDescription: { en: string; id: string } | string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  architecture: {
    frontend: string;
    backend: string;
    database: string;
    infrastructure?: string;
  };
  keyFeatures: { en: string[]; id: string[] } | string[];
  category: "Personal Project" | "Internship" | "Freelance" | "Professional";
  type: "Web" | "Mobile";
  views: number;
  overview: { en: string; id: string } | string;
  challenges: { en: string; id: string } | string;
  lessons: { en: string; id: string } | string;
  image: string;
}

export interface GuestbookEntry {
  id: string;
  name: string;
  message: string;
  createdAt: string;
  avatar: string;
}

export interface WorkExperience {
  role: { en: string; id: string } | string;
  company: string;
  companyUrl?: string;
  location: { en: string; id: string } | string;
  period: string;
  duration?: { en: string; id: string } | string;
  type?: { en: string; id: string } | string;
  details: {
    tasks: { en: string[]; id: string[] };
    learned: { en: string[]; id: string[] };
    impact: { en: string[]; id: string[] };
  };
}

export interface Education {
  degree: { en: string; id: string } | string;
  institution: { en: string; id: string } | string;
  location: { en: string; id: string } | string;
  period: string;
  gpa?: string;
}

export const profile = {
  name: "Rosyiq Nuril Hidayat, S.Kom",
  role: "Fullstack Developer",
  bio: {
    en: "Fullstack Developer with 3+ years of experience developing web & mobile systems (Laravel, Flutter, PostgreSQL). Focused on code quality, database query optimization, system debugging, and large-scale ERP module development.",
    id: "Fullstack Developer dengan pengalaman 3+ tahun mengembangkan sistem berbasis web & mobile (Laravel, Flutter, PostgreSQL). Berfokus pada kualitas kode, optimasi query basis data, debugging sistem, dan pengembangan modul ERP berskala besar."
  },
  location: {
    en: "Pamekasan, East Java, Indonesia",
    id: "Pamekasan, Jawa Timur, Indonesia"
  },
  status: {
    en: "Available for freelance & full-time positions",
    id: "Tersedia untuk posisi freelance & full-time"
  },
  socials: {
    github: "https://github.com/NightLabs12",
    linkedin: "https://www.linkedin.com/in/rosyiq-nuril-hidayat/",
    email: "rosyiqnurilhidayat@gmail.com",
  },
  skills: [
    { category: "Backend Development", items: ["Laravel (PHP)", "REST API", "PostgreSQL", "MySQL", "Query Optimization"] },
    { category: "Mobile & Frontend", items: ["Flutter (Cross-platform)", "Android SDK", "JavaScript", "Bootstrap", "HTML5 & CSS3", "UI/UX (Figma)"] },
    { category: "Tools & Infrastructure", items: ["Git", "Docker", "System Debugging", "API Integration", "Nginx", "Agile Collaboration"] },
  ]
};

export const projects: Project[] = [
  {
    id: "1",
    slug: "web-based-erp-system",
    title: "Web-Based ERP System",
    description: {
      en: "Integrated ERP system for stock opname, procurement, HR, and company reporting.",
      id: "Sistem ERP terintegrasi untuk stok opname, pengadaan barang, manajemen SDM, dan pelaporan perusahaan."
    },
    fullDescription: {
      en: "A web-based ERP system built to manage internal operations for PT. Inaugurasi Pelangi Nusantara, covering stock opname, procurement, HR, and reporting modules. Focused on organizing warehouse stock records and optimizing the PostgreSQL database for faster report query generation.",
      id: "Sistem ERP berbasis web untuk mengelola operasional internal PT. Inaugurasi Pelangi Nusantara, mencakup modul stok opname, pengadaan barang, manajemen SDM, dan rekap data laporan. Fokus utamanya adalah merapikan alur pencatatan stok gudang dan optimasi database PostgreSQL agar penarikan data laporan tetap cepat."
    },
    tags: ["Laravel", "PHP", "PostgreSQL", "Bootstrap", "Git"],
    githubUrl: "https://github.com/NightLabs12",
    liveUrl: "http://172.232.245.132/mini-erp/",
    architecture: {
      frontend: "HTML5/TailwindCSS & JavaScript dengan integrasi Blade templates.",
      backend: "Laravel Framework dengan RESTful API architecture.",
      database: "PostgreSQL dengan optimasi indeks untuk mempercepat pemrosesan data laporan stok opname.",
      infrastructure: "Di-deploy pada Linux VPS menggunakan Nginx sebagai web server."
    },
    keyFeatures: {
      en: [
        "Stock Opname Module (real-time stock tracking & inventory logs).",
        "Procurement System with multi-level approval workflow.",
        "HR Module (Attendance, payroll, and performance appraisal).",
        "Reporting system for warehouse activity and financial summaries."
      ],
      id: [
        "Modul Stok Opname (pelacakan stok real-time & log inventaris).",
        "Sistem Procurement (pengadaan barang) dengan alur persetujuan bertingkat.",
        "Modul SDM (Absensi, penggajian, dan penilaian kinerja karyawan).",
        "Sistem Laporan untuk aktivitas gudang dan ringkasan keuangan."
      ]
    },
    category: "Professional",
    type: "Web",
    views: 412,
    image: "/images/web-erp.png",
    overview: {
      en: "This ERP system was developed to streamline daily operations. Staff can monitor stock opname in real-time, submit procurement requests with approval workflows, and manage attendance and payroll in a centralized platform.",
      id: "Sistem ERP ini dikembangkan untuk mempercepat operasional harian perusahaan. Di sini, staf bisa memantau stok opname secara real-time, mengajukan permintaan barang (procurement) dengan persetujuan bertingkat, serta mengelola data absensi dan penggajian secara terpusat."
    },
    challenges: {
      en: "The main challenge was handling large amounts of stock opname and activity log data, which originally slowed down the query response. The solution was optimizing PostgreSQL indexing on date and warehouse ID columns, and simplifying the aggregation query.",
      id: "Tantangan utamanya adalah ketika memproses data laporan stock opname dan log aktivitas barang yang sangat banyak. Query database sempat lambat dan membuat browser lemot. Solusinya adalah merapikan indeks (indexing) di PostgreSQL pada kolom tanggal dan ID gudang, serta menyederhanakan query agregasinya."
    },
    lessons: {
      en: "Developing this system taught me the importance of writing clean database migrations and structuring tables correctly. I also learned how to read query execution plans to optimize database performance.",
      id: "Pengembangan sistem ini mengajarkan saya pentingnya merancang migrasi database yang rapi dan struktur tabel yang tepat. Saya juga belajar cara membaca execution plan query untuk mengoptimalkan kinerja database."
    }
  },
  {
    id: "2",
    slug: "sales-erp-mobile-app",
    title: "Sales ERP Mobile Application",
    description: {
      en: "Mobile application for field sales team to input Sales Orders and sync data in real-time.",
      id: "Aplikasi seluler pendukung tim sales lapangan untuk input Sales Order dan sinkronisasi data secara real-time."
    },
    fullDescription: {
      en: "A mobile application built for field sales teams to input Sales Orders directly from store locations, view transaction history, and sync data back to the server. The app is actively deployed and used by 3 corporate clients.",
      id: "Aplikasi mobile yang dibuat khusus untuk tim sales lapangan agar bisa input pesanan (Sales Order) langsung dari lokasi toko, melihat riwayat transaksi, dan sinkronisasi data ke server. Aplikasi ini sudah dipakai secara aktif oleh 3 perusahaan klien."
    },
    tags: ["Flutter", "Laravel", "PostgreSQL", "REST API"],
    githubUrl: "https://github.com/NightLabs12",
    architecture: {
      frontend: "Flutter SDK (Dart) untuk platform Android dan iOS dengan state management yang efisien.",
      backend: "Layanan backend menggunakan Laravel API untuk pemrosesan data yang terstruktur.",
      database: "PostgreSQL sebagai database utama untuk menyimpan data transaksi penjualan.",
      infrastructure: "Dockerized containers, di-deploy di cloud infrastruktur PT. Inaugurasi Pelangi Nusantara."
    },
    keyFeatures: {
      en: [
        "Create and manage Sales Orders directly from the field.",
        "Real-time data synchronization with central ERP system.",
        "Customer search and order history listing.",
        "Direct receipt printing via Bluetooth printer."
      ],
      id: [
        "Membuat dan mengelola Sales Order langsung dari lapangan.",
        "Sinkronisasi data real-time dengan sistem ERP pusat.",
        "Pencarian data pelanggan dan daftar riwayat pesanan.",
        "Pencetakan struk pesanan langsung melalui printer Bluetooth."
      ]
    },
    category: "Professional",
    type: "Mobile",
    views: 289,
    image: "/images/sales-erp-slide.png",
    overview: {
      en: "This app helps sales reps record Sales Orders directly from the field, eliminating manual paperwork. It connects to the backend via Laravel API and supports instant receipt printing using portable Bluetooth thermal printers.",
      id: "Aplikasi ini mempermudah tim sales mencatat pesanan penjualan (Sales Order) langsung dari lapangan tanpa perlu mencatat manual. Aplikasi ini terhubung ke sistem backend menggunakan Laravel API dan mendukung pencetakan struk penjualan secara instan menggunakan printer thermal Bluetooth."
    },
    challenges: {
      en: "The biggest challenge was allowing sales reps to input orders in areas with weak internet signals. The solution was implementing local storage (SQLite) in the Flutter app to temporarily save orders and automatically sync them to the server once a stable connection is detected.",
      id: "Tantangan terbesar adalah saat sales harus menginput orderan di daerah yang susah sinyal. Solusinya dengan menerapkan penyimpanan data lokal (SQLite) pada aplikasi Flutter. Jadi, data pesanan disimpan dulu di HP, lalu otomatis terkirim ke server begitu perangkat mendapatkan sinyal internet yang stabil."
    },
    lessons: {
      en: "This project deepened my understanding of offline-first app architecture and state management in Flutter. I also learned how to handle asynchronous data synchronization between local SQLite and a remote Laravel API.",
      id: "Proyek ini memperdalam pemahaman saya tentang arsitektur aplikasi offline-first dan manajemen state di Flutter. Saya juga belajar cara menangani sinkronisasi data asinkron antara SQLite lokal dan Laravel API di server."
    }
  },
  {
    id: "3",
    slug: "cafein-knowledge-sharing",
    title: "cafeIN Knowledge Sharing Platform",
    description: {
      en: "INKINDO's internal mobile application for sharing scientific knowledge and articles among staff.",
      id: "Aplikasi mobile internal INKINDO untuk berbagi pengetahuan ilmiah dan artikel di kalangan staf."
    },
    fullDescription: {
      en: "A mobile internal knowledge sharing platform developed during an internship at INKINDO. It allows engineers and staff to share technical insights, research articles, and scientific discussions.",
      id: "Platform berbagi pengetahuan (knowledge sharing) internal berbasis mobile yang dikembangkan selama masa magang di INKINDO. Memungkinkan para insinyur dan staf berbagi wawasan teknis, artikel penelitian, dan diskusi ilmiah."
    },
    tags: ["Flutter", "Laravel", "MySQL", "REST API"],
    githubUrl: "https://github.com/NightLabs12",
    architecture: {
      frontend: "Flutter SDK (Dart) untuk platform Android dengan state management yang responsif.",
      backend: "Laravel Framework dengan RESTful API architecture.",
      database: "MySQL sebagai penyimpanan relasional data pengguna dan konten artikel.",
      infrastructure: "Hosted on shared hosting server dengan API endpoints terenkripsi."
    },
    keyFeatures: {
      en: [
        "Technical article publishing system with tag classification.",
        "Interactive discussion forums and Q&A inside posts.",
        "Automatic push notifications for new articles or comments.",
        "Article bookmarking and smart content search."
      ],
      id: [
        "Sistem publikasi artikel teknis dengan kategorisasi tag.",
        "Forum diskusi interaktif dan fitur tanya-jawab di dalam postingan.",
        "Pemberitahuan push otomatis saat ada artikel atau komentar baru.",
        "Bookmark artikel dan pencarian konten secara cerdas."
      ]
    },
    category: "Internship",
    type: "Mobile",
    views: 154,
    image: "/images/projects/cafein-knowledge-sharing.png",
    overview: {
      en: "cafeIN is an internal application developed to facilitate the exchange of information and knowledge among engineers and staff at INKINDO. The platform supports technical article publishing, structured Q&A discussions, archiving important materials, and bookmarking favorite articles. Using Flutter and Laravel API, the app provides a highly responsive and fluid user experience for all organization members.",
      id: "cafeIN adalah sebuah aplikasi internal yang dikembangkan untuk memfasilitasi pertukaran informasi dan pengetahuan di kalangan insinyur serta staf INKINDO. Platform ini mendukung publikasi artikel teknis, modul diskusi tanya-jawab yang terstruktur, pengarsipan materi penting, serta bookmark untuk artikel pilihan. Dengan adopsi Flutter dan Laravel API, aplikasi ini memberikan pengalaman pengguna yang sangat responsif dan lancar bagi seluruh anggota organisasi."
    },
    challenges: {
      en: "Designing the MySQL relational database schema and integrating real-time push notifications to alert users of new articles or discussion replies. We solved this by integrating Firebase Cloud Messaging (FCM) and developing efficient REST API endpoints in Laravel to minimize mobile data consumption.",
      id: "Mendesain skema database relasional MySQL dan mengintegrasikan notifikasi waktu nyata (Real-time Push Notifications) untuk memberi tahu pengguna saat ada artikel baru atau tanggapan diskusi. Kami berhasil menyelesaikannya dengan mengintegrasikan Firebase Cloud Messaging (FCM) dan mengembangkan REST API endpoints yang efisien menggunakan Laravel untuk menghemat konsumsi data perangkat mobile."
    },
    lessons: {
      en: "Through this project, I gained a solid understanding of mobile development lifecycle with Flutter and REST API architecture in Laravel. I also learned the importance of designing user-friendly interfaces (UI/UX), especially for reader-focused applications.",
      id: "Melalui proyek ini, saya memperoleh pemahaman yang solid tentang siklus hidup pengembangan aplikasi mobile Flutter serta arsitektur REST API di Laravel. Saya juga belajar pentingnya merancang antarmuka pengguna (UI/UX) yang ramah pengguna, terutama untuk aplikasi yang berfokus pada pembacaan teks yang nyaman."
    }
  },
  {
    id: "4",
    slug: "flowly-landing-page",
    title: "Flowly SaaS Landing Page",
    description: {
      en: "Bilingual (ID/EN) SaaS landing page for a fictional product, built with React, Vite, and Framer Motion.",
      id: "Landing page SaaS dua bahasa (ID/EN) untuk produk fiktif, dibangun dengan React, Vite, dan Framer Motion."
    },
    fullDescription: {
      en: "Flowly is a demo landing page for a fictional productivity workspace. It ships a complete marketing page (hero, dashboard mockup, social proof, features, how it works, interactive product preview, pricing, testimonials, FAQ, and final CTA) with an Indonesian/English language switch, keyboard-accessible dialogs, and motion that respects prefers-reduced-motion. All logos, numbers, testimonials, and accounts are explicitly labeled as demo content.",
      id: "Flowly adalah landing page demo untuk produk ruang kerja produktivitas fiktif. Halaman pemasaran lengkap (hero, mockup dashboard, social proof, fitur, cara kerja, preview produk interaktif, harga, testimoni, FAQ, dan CTA penutup) disertai sakelar bahasa Indonesia/Inggris, dialog yang ramah keyboard, serta animasi yang menghormati prefers-reduced-motion. Semua logo, angka, testimoni, dan akun diberi label demo secara eksplisit."
    },
    tags: ["React", "Vite", "Framer Motion", "JavaScript", "CSS"],
    githubUrl: "https://github.com/NightLabs12/flowly",
    liveUrl: "http://172.232.245.132/flowly/",
    architecture: {
      frontend: "React 18 + Vite dengan komponen terpisah per section, animasi Framer Motion, dan dictionary i18n ID/EN tanpa dependensi tambahan.",
      backend: "Tidak ada backend; sepenuhnya situs statis yang di-build menjadi aset hashed.",
      database: "Tidak ada database. Preferensi bahasa disimpan di localStorage (kunci flowly-language).",
      infrastructure: "Di-build di dalam image Docker (Node) dan disajikan nginx pada path /flowly/ di balik Traefik."
    },
    keyFeatures: {
      en: [
        "Bilingual UI (Indonesian/English) with persisted language preference and synced document metadata.",
        "Four interactive product preview tabs with keyboard navigation (Tab, Arrow Left/Right).",
        "Accessible dialogs (login, signup, privacy, terms) with Escape handling and focus return.",
        "Motion with reduced-motion fallbacks: scroll reveal, reading progress, staggered headline, animated timeline.",
        "Responsive layout with no horizontal overflow down to 390 px."
      ],
      id: [
        "Antarmuka dua bahasa (Indonesia/Inggris) dengan preferensi tersimpan dan metadata dokumen yang ikut berubah.",
        "Empat tab preview produk interaktif dengan navigasi keyboard (Tab, panah kiri/kanan).",
        "Dialog aksesibel (login, signup, privasi, ketentuan) dengan Escape dan pengembalian fokus.",
        "Animasi dengan fallback reduced-motion: scroll reveal, progres baca, headline stagger, garis waktu animasi.",
        "Tata letak responsif tanpa overflow horizontal hingga lebar 390 px."
      ]
    },
    category: "Personal Project",
    type: "Web",
    views: 96,
    image: "/images/projects/flowly.png",
    overview: {
      en: "Flowly explores how a marketing page can feel deliberate instead of templated: a single solid violet accent, typographic timeline instead of icon circles, two balanced pricing tiers, and demo-labeled proof points. The language switch updates every string, html lang, page title, meta description, and OG tags without shifting the layout.",
      id: "Flowly mengeksplorasi bagaimana halaman pemasaran bisa terasa disengaja alih-alih templat: satu aksen violet solid, garis waktu tipografis alih-alih ikon bulat, dua tier harga yang seimbang, dan bukti sosial berlabel demo. Sakelar bahasa memperbarui seluruh teks, html lang, judul, meta description, dan tag OG tanpa menggeser tata letak."
    },
    challenges: {
      en: "Keeping every string out of the components while supporting two languages without layout shift was the main challenge. The solution was a single typed dictionary plus a provider that writes html lang and document metadata, so components only read keys and the layout never depends on copy length. The second challenge was motion: every animation needed a reduced-motion path and a fallback when IntersectionObserver is unavailable.",
      id: "Tantangan utamanya adalah mengeluarkan semua teks dari komponen namun tetap mendukung dua bahasa tanpa pergeseran tata letak. Solusinya adalah satu dictionary bertipe plus provider yang menulis html lang dan metadata dokumen, sehingga komponen hanya membaca kunci dan tata letak tidak bergantung pada panjang teks. Tantangan kedua adalah animasi: setiap animasi butuh jalur reduced-motion dan fallback bila IntersectionObserver tidak tersedia."
    },
    lessons: {
      en: "I learned to treat copy as data, to test accessibility with a keyboard only, and to keep animation budgets honest: no infinite loops, no motion that hides content, and no effect that cannot be disabled. Building the Docker/nginx deployment also taught me how base paths interact with client routing and asset hashing.",
      id: "Saya belajar memperlakukan teks sebagai data, menguji aksesibilitas hanya dengan keyboard, dan menjaga anggaran animasi tetap jujur: tanpa loop tanpa henti, tanpa gerak yang menyembunyikan konten, dan tanpa efek yang tidak bisa dimatikan. Menyiapkan deployment Docker/nginx juga mengajarkan bagaimana base path berinteraksi dengan routing klien dan hashing aset."
    }
  }
];

export const workExperience: WorkExperience[] = [
  {
    role: {
      en: "Fullstack Developer",
      id: "Fullstack Developer"
    },
    company: "INSPIRA - PT. Inaugurasi Pelangi Nusantara",
    companyUrl: "https://www.inaugurasipelanginusantara.com",
    location: {
      en: "Surabaya, Indonesia",
      id: "Surabaya, Indonesia"
    },
    period: "2024 - 2026",
    duration: {
      en: "2 yrs",
      id: "2 thn"
    },
    type: {
      en: "Full-time",
      id: "Penuh Waktu"
    },
    details: {
      tasks: {
        en: [
          "Developed & maintained Laravel-based web ERP & PostgreSQL (modules: inventory, procurement, HR, & finance).",
          "Built & maintained Flutter Sales ERP mobile app with Laravel API backend for real-time synchronization.",
          "Integrated and optimized backend REST APIs to handle data synchronization and background tasks."
        ],
        id: [
          "Mengembangkan & memelihara sistem ERP berbasis web menggunakan Laravel (PHP) & PostgreSQL (modul inventaris, pengadaan, HR, & keuangan).",
          "Membangun & memelihara aplikasi seluler Sales ERP menggunakan Flutter dengan backend Laravel API untuk sinkronisasi data secara efisien.",
          "Mengintegrasikan dan mengoptimalkan REST API backend untuk menangani sinkronisasi data dan background processing."
        ]
      },
      learned: {
        en: [
          "Database indexing and query optimization techniques in PostgreSQL.",
          "RESTful API design and database query optimization in Laravel.",
          "Offline-first state management architectures in Flutter using SQLite."
        ],
        id: [
          "Teknik pengindeksan database dan optimasi query di PostgreSQL.",
          "Desain RESTful API dan optimasi kueri basis data pada Laravel.",
          "Arsitektur manajemen state offline-first pada Flutter menggunakan SQLite."
        ]
      },
      impact: {
        en: [
          "Improved report query generation speed.",
          "Successfully delivered 7 production applications (3 web, 4 mobile) serving 10-20 active business users."
        ],
        id: [
          "Meningkatkan kecepatan query laporan-laporan.",
          "Berhasil merilis 7 aplikasi produksi (3 web, 4 mobile) yang melayani 10-20 pengguna bisnis aktif."
        ]
      }
    }
  },
  {
    role: {
      en: "Apprentice Software Engineer",
      id: "Apprentice Software Engineer"
    },
    company: "INKINDO",
    companyUrl: "https://www.inkindo.org",
    location: {
      en: "Surabaya, Indonesia",
      id: "Surabaya, Indonesia"
    },
    period: "2023 - 2024",
    duration: {
      en: "6 mos",
      id: "6 bln"
    },
    type: {
      en: "Internship",
      id: "Magang"
    },
    details: {
      tasks: {
        en: [
          "Developed mobile app 'cafeIN' using Flutter and Laravel API - internal staff scientific knowledge and technical article sharing platform.",
          "Applied UI/UX principles to create an intuitive and user-friendly mobile interface."
        ],
        id: [
          "Mengembangkan aplikasi mobile 'cafeIN' menggunakan Flutter dan Laravel API - platform berbagi pengetahuan ilmiah dan artikel teknis internal staf.",
          "Menerapkan prinsip UI/UX untuk menciptakan antarmuka mobile yang intuitif dan ramah pengguna."
        ]
      },
      learned: {
        en: [
          "Learned mobile app lifecycle and core state management concepts in Flutter.",
          "RESTful API endpoints design and Firebase Cloud Messaging (FCM) integration for push notifications."
        ],
        id: [
          "Belajar memahami lifecycle aplikasi mobile dan konsep dasar state management di Flutter.",
          "Desain endpoints RESTful API serta integrasi Firebase Cloud Messaging (FCM) untuk notifikasi push."
        ]
      },
      impact: {
        en: [
          "Improved internal knowledge sharing efficiency by introducing a central digital platform for staff."
        ],
        id: [
          "Meningkatkan efisiensi berbagi pengetahuan internal dengan memperkenalkan platform digital terpusat bagi staf."
        ]
      }
    }
  }
];

export const education: Education[] = [
  {
    degree: {
      en: "Bachelor of Informatics (S.Kom)",
      id: "Sarjana Komputer (S.Kom)"
    },
    institution: {
      en: "17 Agustus 1945 University Surabaya",
      id: "Universitas 17 Agustus 1945 Surabaya"
    },
    location: {
      en: "Surabaya, Indonesia",
      id: "Surabaya, Indonesia"
    },
    period: "2020 - 2024",
    gpa: "3.73 / 4.00"
  },
  {
    degree: {
      en: "Natural Sciences (MIPA)",
      id: "Matematika dan Ilmu Pengetahuan Alam (MIPA)"
    },
    institution: {
      en: "State Senior High School 1 Pamekasan",
      id: "SMA Negeri 1 Pamekasan"
    },
    location: {
      en: "Pamekasan, East Java, Indonesia",
      id: "Pamekasan, Jawa Timur, Indonesia"
    },
    period: "2017 - 2020"
  }
];

export const initialGuestbook: GuestbookEntry[] = [
  {
    id: "g1",
    name: "PT. Inaugurasi Pelangi Nusantara",
    message: "Rosyiq memiliki kontribusi luar biasa dalam pengembangan ERP dan modul sales kami. Kerja keras dan dedikasinya dalam menyelesaikan bug sangat kami apresiasi!",
    createdAt: "2026-06-25T10:15:00.000Z",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Inspira"
  },
  {
    id: "g2",
    name: "Inkindo Team",
    message: "Hasil aplikasi cafeIN buatan Rosyiq sangat membantu program internal kami. Kemampuan pemecahan masalah dan UI/UX yang ramah pengguna patut diacungi jempol.",
    createdAt: "2026-06-25T11:45:00.000Z",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Inkindo"
  },
  {
    id: "g3",
    name: "Universitas 17 Agustus 1945 Surabaya",
    message: "Rosyiq lulus sebagai Sarjana Komputer dengan IPK yang sangat memuaskan (3.73). Karyanya di bidang rekayasa perangkat lunak sangat menginspirasi mahasiswa lain.",
    createdAt: "2026-06-25T13:20:00.000Z",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Untag"
  }
];

export interface Achievement {
  id: string;
  title: { en: string; id: string } | string;
  issuer: string;
  credentialId: string;
  credentialUrl: string;
  issuedDate: { en: string; id: string } | string;
  category: string;
  tags: string[];
  image: string;
}

export const achievements: Achievement[] = [
  {
    id: "a1",
    title: {
      en: "Cloud Practitioner Essentials (Belajar Dasar AWS Cloud)",
      id: "Cloud Practitioner Essentials (Belajar Dasar AWS Cloud)"
    },
    issuer: "Dicoding Indonesia",
    credentialId: "4EXGNNKKDZRL",
    credentialUrl: "https://www.dicoding.com/certificates/4EXGNNKKDZRL",
    issuedDate: {
      en: "11 May 2023",
      id: "11 Mei 2023"
    },
    category: "Course",
    tags: ["Cloud", "AWS", "Infrastructure"],
    image: "/images/achievements/aws-cloud.png"
  },
  {
    id: "a2",
    title: {
      en: "Belajar Dasar Structured Query Language (SQL)",
      id: "Belajar Dasar Structured Query Language (SQL)"
    },
    issuer: "Dicoding Indonesia",
    credentialId: "MRZMLY4RLXYQ",
    credentialUrl: "https://www.dicoding.com/certificates/MRZMLY4RLXYQ",
    issuedDate: {
      en: "01 October 2023",
      id: "01 Oktober 2023"
    },
    category: "Course",
    tags: ["Database", "SQL", "Query"],
    image: "/images/achievements/sql.png"
  },
  {
    id: "a3",
    title: {
      en: "Belajar Dasar Pemrograman Web",
      id: "Belajar Dasar Pemrograman Web"
    },
    issuer: "Dicoding Indonesia",
    credentialId: "98XWV5K0JPM3",
    credentialUrl: "https://www.dicoding.com/certificates/98XWV5K0JPM3",
    issuedDate: {
      en: "25 September 2023",
      id: "25 September 2023"
    },
    category: "Course",
    tags: ["Frontend", "HTML", "CSS", "Web"],
    image: "/images/achievements/web-programming.png"
  },
  {
    id: "a4",
    title: { en: "Microsoft Excel Certification", id: "Sertifikasi Microsoft Excel" },
    issuer: "Lembaga Pelatihan",
    credentialId: "EXCEL-001",
    credentialUrl: "/images/achievements/Sertifikat_Excel_Rosyiq_Nuril_Hidayat.pdf",
    issuedDate: { en: "2023", id: "2023" },
    category: "Course",
    tags: ["Excel"],
    image: "/images/achievements/Sertifikat_Excel_Rosyiq_Nuril_Hidayat.png"
  },
  {
    id: "a5",
    title: { en: "Flutter Development", id: "Pengembangan Flutter" },
    issuer: "Lembaga Pelatihan",
    credentialId: "FLUTTER-001",
    credentialUrl: "/images/achievements/Sertifikat_Flutter_Rosyiq_Nuril_Hidayat.pdf",
    issuedDate: { en: "2023", id: "2023" },
    category: "Course",
    tags: ["Flutter", "Mobile"],
    image: "/images/achievements/Sertifikat_Flutter_Rosyiq_Nuril_Hidayat.png"
  },
  {
    id: "a6",
    title: { en: "Internet of Things (IoT)", id: "Internet of Things (IoT)" },
    issuer: "Lembaga Pelatihan",
    credentialId: "IOT-001",
    credentialUrl: "/images/achievements/Sertifikat_IoT_Rosyiq_Nuril_Hidayat.pdf",
    issuedDate: { en: "2023", id: "2023" },
    category: "Course",
    tags: ["IoT"],
    image: "/images/achievements/Sertifikat_IoT_Rosyiq_Nuril_Hidayat.png"
  },

  {
    id: "a8",
    title: { en: "ReactJS Development", id: "Pengembangan ReactJS" },
    issuer: "Lembaga Pelatihan",
    credentialId: "REACT-001",
    credentialUrl: "/images/achievements/Sertifikat_ReactJS_Rosyiq_Nuril_Hidayat.pdf",
    issuedDate: { en: "2023", id: "2023" },
    category: "Course",
    tags: ["ReactJS", "Frontend"],
    image: "/images/achievements/Sertifikat_ReactJS_Rosyiq_Nuril_Hidayat.png"
  },

];
