import {
  Banner,
  Statistics,
  Skema,
  Jadwal,
  Berita,
  Pengumuman,
  Sertifikat,
  DownloadDoc,
  Gallery,
  Faq,
  Testimonial,
  Partner,
  Pengurus,
  Asesor,
  TUK,
  Pendaftaran,
  AuditLog,
  Prodi,
  Profil
} from "./types";

export const seedBanners: Banner[] = [
  {
    id: "banner-1",
    title: "LSP VOKASI IPB",
    subtitle: "Membangun Kompetensi Unggul, Menghasilkan Profesional Bersertifikasi BNSP di Era Digital.",
    imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1200&auto=format&fit=crop",
    ctaText: "Daftar Sertifikasi",
    ctaLink: "pendaftaran"
  },
  {
    id: "banner-2",
    title: "Sertifikasi Kompetensi Industri",
    subtitle: "Menjamin ketersediaan tenaga kerja vokasi yang terampil, kompeten, dan siap bersaing secara global.",
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
    ctaText: "Lihat Skema Sertifikasi",
    ctaLink: "sertifikasi"
  },
  {
    id: "banner-3",
    title: "Fasilitas TUK Modern & Standar Nasional",
    subtitle: "Didukung oleh Tempat Uji Kompetensi yang representatif dan Asesor berpengalaman di bidangnya.",
    imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
    ctaText: "Jadwal Sertifikasi",
    ctaLink: "jadwal"
  }
];

export const seedStats: Statistics = {
  skemaCount: 15,
  asesorCount: 3,
  asesiCount: 2400,
  sertifikatCount: 2088,
  lulusCount: 2038,
  visitors: 12450
};

export const seedSkemas: Skema[] = [
  {
    id: "skema-1",
    code: "SKM-01-PRG-2026",
    title: "Junior Web Developer",
    field: "Teknologi Informasi",
    type: "Klaster",
    level: 3,
    status: "Aktif",
    units: [
      { code: "J.620100.005.02", title: "Menentukan Spesifikasi Program" },
      { code: "J.620100.009.01", title: "Menggunakan Struktur Data" },
      { code: "J.620100.016.01", title: "Menulis Kode dengan Prinsip Berorientasi Objek" },
      { code: "J.620100.017.02", title: "Mengimplementasikan Pemrograman Web" },
      { code: "J.620100.022.02", title: "Mengimplementasikan Basis Data" }
    ],
    requirements: [
      "Mahasiswa aktif Sekolah Vokasi IPB Program Studi Teknologi Rekayasa Perangkat Lunak minimal semester 4",
      "Atau umum yang memiliki ijazah SMA/SMK sederajat dan sertifikat pelatihan terkait pemrograman web",
      "Portofolio minimal 1 aplikasi web dinamis yang telah berjalan"
    ],
    requiredDocs: [
      "KTP / Kartu Identitas",
      "KTM (khusus mahasiswa SV IPB)",
      "Transkrip Nilai Terakhir (khusus mahasiswa)",
      "Sertifikat Pelatihan Pemrograman Web atau Portofolio Aplikasi",
      "Pas Foto Formal (Background Merah)"
    ],
    fee: 350000,
    duration: "1 Hari",
    schedule: "Setiap bulan (Minggu ke-2 & ke-4)",
    quota: 20,
    location: "TUK Komputer Kampus Cilibende IPB",
    faq: [
      { q: "Apakah uji kompetensi dilakukan secara online?", a: "Uji kompetensi dilakukan secara luring (offline) di TUK Komputer Kampus Cilibende Sekolah Vokasi IPB dengan pengawasan langsung dari Asesor." },
      { q: "Berapa lama masa berlaku sertifikat kompetensi ini?", a: "Sertifikat BNSP berlaku selama 3 (tiga) tahun sejak tanggal diterbitkan." }
    ]
  },
  {
    id: "skema-2",
    code: "SKM-02-DM-2026",
    title: "Digital Marketing Specialist",
    field: "Manajemen & Bisnis",
    type: "Okupasi",
    level: 4,
    status: "Aktif",
    units: [
      { code: "M.702090.001.01", title: "Merancang Strategi Pemasaran Digital" },
      { code: "M.702090.002.01", title: "Melakukan Riset Pasar Digital" },
      { code: "M.702090.005.02", title: "Mengelola Akun Media Sosial Bisnis" },
      { code: "M.702090.008.01", title: "Merancang Iklan Digital Berbayar (Ads)" },
      { code: "M.702090.012.02", title: "Menganalisis Kinerja Kampanye Digital" }
    ],
    requirements: [
      "Mahasiswa aktif SV IPB Program Studi Komunikasi Digital dan Media minimal semester 4",
      "Atau umum yang berpengalaman kerja di bidang pemasaran minimal 1 tahun",
      "Portofolio kampanye pemasaran digital atau pengelolaan media sosial bisnis"
    ],
    requiredDocs: [
      "KTP / Kartu Identitas",
      "Pas Foto Formal",
      "Portofolio Laporan Google Analytics / Laporan Iklan Sosmed / Akun Bisnis",
      "Surat Keterangan Kerja (bagi peserta umum)"
    ],
    fee: 400000,
    duration: "1 Hari",
    schedule: "Setiap akhir bulan",
    quota: 15,
    location: "TUK Komunikasi Kampus Cilibende IPB",
    faq: [
      { q: "Apa saja kriteria portofolio digital marketing?", a: "Dapat berupa screenshot dashboard ads, bukti pertumbuhan followers, rencana konten, atau laporan SEO audit yang pernah dikerjakan." }
    ]
  },
  {
    id: "skema-3",
    code: "SKM-03-NET-2026",
    title: "Network Administrator",
    field: "Teknologi Informasi",
    type: "Klaster",
    level: 3,
    status: "Aktif",
    units: [
      { code: "J.620900.001.02", title: "Merancang Topologi Jaringan Komputer" },
      { code: "J.620900.003.01", title: "Mengonfigurasi Switch Jaringan" },
      { code: "J.620900.005.01", title: "Mengonfigurasi Routing pada Router" },
      { code: "J.620900.010.02", title: "Mengamankan Jaringan Komputer" },
      { code: "J.620900.012.01", title: "Melakukan Troubleshooting Jaringan" }
    ],
    requirements: [
      "Mahasiswa aktif SV IPB Program Studi Teknologi Rekayasa Jaringan atau Sistem Informasi minimal semester 4",
      "Menguasai konsep dasar subnetting, routing, dan switching jaringan Cisco/Mikrotik"
    ],
    requiredDocs: [
      "KTP / Kartu Identitas",
      "KTM (khusus mahasiswa SV IPB)",
      "Transkrip Nilai atau Sertifikat CISCO/Mikrotik Academy",
      "Pas Foto Formal"
    ],
    fee: 380000,
    duration: "1 Hari",
    schedule: "Minggu ke-1 setiap bulan",
    quota: 15,
    location: "TUK Jaringan Gedung Delta SV IPB",
    faq: [
      { q: "Apakah uji kompetensi menggunakan perangkat fisik?", a: "Uji kompetensi menggunakan gabungan antara simulasi (Cisco Packet Tracer / GNS3) dan perangkat keras router/switch fisik di laboratorium." }
    ]
  },
  {
    id: "skema-4",
    code: "SKM-04-ACC-2026",
    title: "Teknisi Akuntansi Pratama",
    field: "Akuntansi",
    type: "KKNI",
    level: 2,
    status: "Aktif",
    units: [
      { code: "M.692000.001.02", title: "Memproses Entri Jurnal" },
      { code: "M.692000.002.02", title: "Memproses Buku Besar" },
      { code: "M.692000.008.01", title: "Menyusun Laporan Keuangan" },
      { code: "M.692000.015.02", title: "Mengoperasikan Paket Program Pengolah Angka/Spreadsheet" }
    ],
    requirements: [
      "Mahasiswa aktif Akuntansi SV IPB semester 4 ke atas",
      "Telah menempuh dan lulus mata kuliah Pengantar Akuntansi I & II dan Spreadsheet"
    ],
    requiredDocs: [
      "KTP / Kartu Identitas",
      "Transkrip Nilai Akademik Terakhir",
      "Pas Foto Formal"
    ],
    fee: 300000,
    duration: "1 Hari",
    schedule: "Setiap bulan (Minggu ke-3)",
    quota: 25,
    location: "TUK Lab Akuntansi Kampus Cilibende",
    faq: []
  },
  {
    id: "skema-5",
    code: "SKM-05-AGR-2026",
    title: "Supervisor Agribisnis Retail",
    field: "Pertanian & Agribisnis",
    type: "Okupasi",
    level: 4,
    status: "Aktif",
    units: [
      { code: "A.011100.001.01", title: "Merencanakan Pasokan Produk Pertanian" },
      { code: "A.011100.005.02", title: "Mengelola Kualitas Pasca Panen Hortikultura" },
      { code: "A.011100.012.01", title: "Merancang Promosi Produk Pertanian Retail" },
      { code: "A.011100.015.02", title: "Mengevaluasi Kinerja Penjualan Retail Agribisnis" }
    ],
    requirements: [
      "Mahasiswa aktif SV IPB Program Studi Manajemen Agribisnis minimal semester 5",
      "Portofolio analisis kelayakan usaha tani atau laporan magang industri ritel modern"
    ],
    requiredDocs: [
      "KTP / Kartu Identitas",
      "KTM",
      "Laporan Portofolio Agribisnis / Laporan Magang",
      "Pas Foto Formal"
    ],
    fee: 450000,
    duration: "2 Hari",
    schedule: "Sesuai kuota terpenuhi",
    quota: 12,
    location: "TUK Kampus Gunung Gede IPB & Mitra Retail",
    faq: [
      { q: "Apakah ada uji lapangan?", a: "Ya, hari pertama berupa uji tertulis dan lisan di kampus Gunung Gede, hari kedua berupa verifikasi lapangan di salah satu mitra retail modern SV IPB." }
    ]
  }
];

export const seedJadwals: Jadwal[] = [
  {
    id: "jadwal-1",
    skemaId: "skema-1",
    skemaTitle: "Junior Web Developer",
    tukName: "TUK Komputer Cilibende - Lab 102",
    date: "2026-07-15",
    time: "08:00 - 16:00 WIB",
    assessors: ["Dr. Eng. Ir. Herdian, M.Kom", "Sofia Rahmawati, S.Kom, M.T"],
    quota: 20,
    registered: 18,
    status: "Mendatang"
  },
  {
    id: "jadwal-2",
    skemaId: "skema-2",
    skemaTitle: "Digital Marketing Specialist",
    tukName: "TUK Komunikasi - Studio Multimedia",
    date: "2026-07-20",
    time: "09:00 - 17:00 WIB",
    assessors: ["Andri Syawaludin, M.Si", "Rizka Amelia, B.A., M.B.A"],
    quota: 15,
    registered: 15,
    status: "Penuh"
  },
  {
    id: "jadwal-3",
    skemaId: "skema-3",
    skemaTitle: "Network Administrator",
    tukName: "TUK Jaringan - Gedung Delta Lt. 2",
    date: "2026-07-25",
    time: "08:00 - 15:30 WIB",
    assessors: ["Bambang Setyawan, S.T, M.T, CCIE"],
    quota: 15,
    registered: 8,
    status: "Mendatang"
  },
  {
    id: "jadwal-4",
    skemaId: "skema-4",
    skemaTitle: "Teknisi Akuntansi Pratama",
    tukName: "TUK Lab Akuntansi - Gedung Utama Lt. 1",
    date: "2026-07-28",
    time: "08:00 - 14:00 WIB",
    assessors: ["Fatimah Zahra, S.E., M.S.Ak, Ak.", "Gunawan, M.Ak"],
    quota: 25,
    registered: 10,
    status: "Mendatang"
  }
];

export const seedBeritas: Berita[] = [
  {
    id: "berita-1",
    title: "Sekolah Vokasi IPB Gelar Sertifikasi Kompetensi Massal bagi 500 Mahasiswa Akhir",
    slug: "sv-ipb-gelar-sertifikasi-massal",
    content: "Sebagai bagian dari upaya menjamin kualitas lulusan yang siap kerja, LSP VOKASI IPB menggelar program sertifikasi kompetensi massal secara gratis bagi mahasiswa semester akhir. Kegiatan ini mencakup 10 skema kompetensi unggulan dari bidang teknologi informasi, akuntansi, komunikasi, hingga manajemen agribisnis.\n\nDirektur Sekolah Vokasi IPB menyampaikan bahwa sertifikasi kompetensi ini merupakan pendamping ijazah (SKPI) yang krusial untuk bersaing di dunia industri modern. BNSP turut memberikan apresiasi tinggi atas kontribusi aktif LSP VOKASI IPB dalam menyiapkan SDM vokasi yang unggul.",
    category: "Berita",
    imageUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800&auto=format&fit=crop",
    tags: ["Sertifikasi Massal", "BNSP", "Mahasiswa Akhir", "Sekolah Vokasi IPB"],
    author: "Humas SV IPB",
    createdAt: "2026-07-01",
    views: 345,
    metaTitle: "Sertifikasi Kompetensi Massal Sekolah Vokasi IPB | LSP VOKASI IPB",
    metaDesc: "LSP VOKASI IPB menyelenggarakan sertifikasi kompetensi bagi 500 mahasiswa akhir sebagai pendamping ijazah (SKPI) siap kerja berstandar BNSP."
  },
  {
    id: "berita-2",
    title: "Pentingnya Sertifikat Kompetensi BNSP untuk Karir Profesional Muda di Era AI",
    slug: "pentingnya-sertifikat-kompetensi-era-ai",
    content: "Perkembangan Artificial Intelligence (AI) yang masif mengubah lansekap dunia kerja. Keterampilan teknis (hard skills) saja kini tidak lagi cukup jika tidak divalidasi oleh lembaga resmi yang berwenang. Di sinilah letak pentingnya Sertifikat Kompetensi BNSP.\n\nSertifikat kompetensi yang diterbitkan oleh BNSP melalui LSP berlisensi memberikan jaminan tertulis bahwa Anda memiliki keahlian yang terstandar nasional dan diakui secara hukum oleh industri. Artikel ini merangkum 5 alasan mengapa Anda harus mengambil sertifikasi kompetensi sekarang juga.",
    category: "Artikel",
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop",
    tags: ["Karir", "Tips", "Era AI", "BNSP"],
    author: "Dr. Herdian, M.Kom",
    createdAt: "2026-07-04",
    views: 189,
    metaTitle: "Pentingnya Sertifikasi BNSP di Era AI | LSP VOKASI IPB",
    metaDesc: "Ketahui pentingnya memiliki sertifikat kompetensi BNSP untuk memperkuat karir profesional muda di tengah gempuran perkembangan kecerdasan buatan."
  },
  {
    id: "berita-3",
    title: "Tips Lolos Uji Kompetensi Skema Junior Web Developer bagi Pemula",
    slug: "tips-lolos-uji-kompetensi-junior-web-developer",
    content: "Mengikuti uji kompetensi pertama kali seringkali menegangkan. Untuk mempermudah Anda menghadapi ujian sertifikasi Junior Web Developer di LSP VOKASI IPB, berikut adalah beberapa tips penting:\n\n1. Pahami dengan seksama Standar Kompetensi Kerja Nasional Indonesia (SKKNI) untuk unit-unit yang diujikan.\n2. Siapkan Portofolio terbaik Anda yang mendemonstrasikan integrasi database, keamanan form dasar, dan struktur kode yang bersih.\n3. Berlatihlah melakukan demonstrasi langsung sambil menjelaskan alur logika program di hadapan asesor.\n4. Pastikan kondisi mental rileks saat tes lisan dan wawancara.",
    category: "Tips Sertifikasi",
    imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop",
    tags: ["Tips", "Junior Web Developer", "Uji Kompetensi", "Software Engeneering"],
    author: "Sofia Rahmawati, M.T",
    createdAt: "2026-07-06",
    views: 290,
    metaTitle: "Tips Lolos Sertifikasi Junior Web Developer | LSP VOKASI IPB",
    metaDesc: "Simak tips dan trik jitu lulus sertifikasi kompetensi Junior Web Developer BNSP dari asesor ahli LSP VOKASI IPB."
  }
];

export const seedPengumumans: Pengumuman[] = [
  {
    id: "peng-1",
    name: "Ahmad Fauzi",
    regNumber: "REG-JWD-2026-0082",
    skemaTitle: "Junior Web Developer",
    period: "Juni 2026",
    status: "Kompeten"
  },
  {
    id: "peng-2",
    name: "Amalia Putri",
    regNumber: "REG-JWD-2026-0083",
    skemaTitle: "Junior Web Developer",
    period: "Juni 2026",
    status: "Kompeten"
  },
  {
    id: "peng-3",
    name: "Budi Santoso",
    regNumber: "REG-DM-2026-0120",
    skemaTitle: "Digital Marketing Specialist",
    period: "Juni 2026",
    status: "Kompeten"
  },
  {
    id: "peng-4",
    name: "Citra Lestari",
    regNumber: "REG-DM-2026-0121",
    skemaTitle: "Digital Marketing Specialist",
    period: "Juni 2026",
    status: "Belum Kompeten"
  },
  {
    id: "peng-5",
    name: "Dedi Setiadi",
    regNumber: "REG-NET-2026-0045",
    skemaTitle: "Network Administrator",
    period: "Juni 2026",
    status: "Menunggu"
  }
];

export const seedSertifikats: Sertifikat[] = [
  {
    id: "cert-1",
    participantName: "Ahmad Fauzi",
    certNumber: "SV-IPB.LSP.JWD-2026-100293",
    skemaTitle: "Junior Web Developer",
    issuedDate: "2026-06-20",
    expiryDate: "2029-06-20",
    status: "Sudah Diambil",
    resiNumber: "JNE-01827391823",
    isValid: true
  },
  {
    id: "cert-2",
    participantName: "Amalia Putri",
    certNumber: "SV-IPB.LSP.JWD-2026-100294",
    skemaTitle: "Junior Web Developer",
    issuedDate: "2026-06-20",
    expiryDate: "2029-06-20",
    status: "Belum Diambil",
    isValid: true
  },
  {
    id: "cert-3",
    participantName: "Budi Santoso",
    certNumber: "SV-IPB.LSP.DM-2026-100341",
    skemaTitle: "Digital Marketing Specialist",
    issuedDate: "2026-06-22",
    expiryDate: "2029-06-22",
    status: "Belum Diambil",
    isValid: true
  }
];

export const seedDownloads: DownloadDoc[] = [
  {
    id: "doc-1",
    title: "Panduan Pendaftaran Sertifikasi LSP SV IPB v2.1",
    category: "Panduan",
    fileUrl: "/docs/Panduan_Pendaftaran_LSP_SV_IPB.pdf",
    fileSize: "2.4 MB",
    downloadCount: 1520,
    updatedAt: "2026-05-12"
  },
  {
    id: "doc-2",
    title: "Formulir FR.APL.01 - Permohonan Sertifikasi Kompetensi",
    category: "FR.APL",
    fileUrl: "/docs/FR_APL_01_Permohonan.docx",
    fileSize: "185 KB",
    downloadCount: 2980,
    updatedAt: "2026-02-10"
  },
  {
    id: "doc-3",
    title: "Formulir FR.APL.02 - Asesmen Mandiri Junior Web Developer",
    category: "FR.APL",
    fileUrl: "/docs/FR_APL_02_JWD_Mandiri.docx",
    fileSize: "210 KB",
    downloadCount: 1240,
    updatedAt: "2026-06-01"
  },
  {
    id: "doc-4",
    title: "SOP Pelaksanaan Uji Kompetensi Offline Masa Normal",
    category: "SOP",
    fileUrl: "/docs/SOP_Uji_Kompetensi_LSP.pdf",
    fileSize: "1.2 MB",
    downloadCount: 560,
    updatedAt: "2026-01-15"
  }
];

export const seedGalleries: Gallery[] = [
  {
    id: "gal-1",
    type: "Foto",
    title: "Pelaksanaan Uji Kompetensi Skema Junior Web Developer",
    url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop",
    album: "Uji Kompetensi 2026"
  },
  {
    id: "gal-2",
    type: "Foto",
    title: "Gedung Sekolah Vokasi IPB Kampus Cilibende",
    url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop",
    album: "Fasilitas Kampus"
  },
  {
    id: "gal-3",
    type: "Foto",
    title: "Sosialisasi LSP SV IPB Bersama Perwakilan BNSP",
    url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop",
    album: "Kegiatan LSP"
  },
  {
    id: "gal-4",
    type: "Video",
    title: "Profil LSP VOKASI IPB - Membangun Kompetensi",
    url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    album: "Video Profil"
  }
];

export const seedFaqs: Faq[] = [
  {
    id: "faq-1",
    question: "Siapa saja yang bisa mendaftar ujian sertifikasi di LSP SV IPB?",
    answer: "LSP SV IPB melayani pendaftaran dari kalangan mahasiswa aktif Sekolah Vokasi IPB (dengan tarif khusus/subsidi kampus) serta peserta umum/praktisi industri yang ingin melakukan validasi kompetensi berstandar BNSP.",
    category: "Pendaftaran"
  },
  {
    id: "faq-2",
    question: "Bagaimana alur pendaftaran sertifikasi?",
    answer: "Alurnya adalah: (1) Mengisi form pendaftaran & upload berkas persyaratan di website ini, (2) Administrator melakukan verifikasi berkas (FR.APL.01 & 02), (3) Jika disetujui, peserta mendapat jadwal uji kompetensi, (4) Melaksanakan ujian di TUK, (5) Menerima hasil kelulusan dan pengambilan sertifikat.",
    category: "Sertifikasi"
  },
  {
    id: "faq-3",
    question: "Apakah biaya pendaftaran bisa dicicil atau di-refund?",
    answer: "Biaya pendaftaran yang telah dibayarkan bersifat final dan tidak dapat di-refund jika asesi mengundurkan diri secara sepihak. Namun jadwal uji kompetensi dapat direschedule maksimal 1 kali jika asesi berhalangan karena kondisi darurat.",
    category: "Pembayaran"
  }
];

export const seedTestimonials: Testimonial[] = [
  {
    id: "test-1",
    name: "Rian Hidayat",
    role: "Software Engineer di GoTo",
    company: "Alumni TRPL SV IPB",
    content: "Sertifikasi Junior Web Developer dari LSP SV IPB benar-benar membantu saya saat melamar kerja pertama kali. HRD sangat mengapresiasi sertifikat BNSP karena diakui secara nasional dan membuktikan kompetensi praktis saya.",
    avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: "test-2",
    name: "Siti Rahma",
    role: "Digital Marketer di Pegadaian",
    company: "Alumni Komunikasi SV IPB",
    content: "Proses ujian di LSP SV IPB sangat profesional dan tertata rapi. Asesornya objektif, memberikan banyak feedback industri, dan Tempat Uji Kompetensinya sangat nyaman. Sangat direkomendasikan!",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
  }
];

export const seedPartners: Partner[] = [
  { id: "p-1", name: "BNSP", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/e/ee/Logo_BNSP.png" },
  { id: "p-2", name: "IPB University", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Logo_IPB.png" },
  { id: "p-3", name: "Sekolah Vokasi IPB", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Logo_IPB.png" },
  { id: "p-4", name: "KADIN Indonesia", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/2/25/Logo_Kadin.png" }
];

export const seedPengurus: Pengurus[] = [
  { id: "peng-1", name: "Dr. Ir. Aceng Hidayat, M.T", role: "Dewan Pengarah LSP SV IPB", imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop", sortOrder: 1 },
  { id: "peng-2", name: "Sophia Rahayu, M.Si, Ak.", role: "Ketua LSP VOKASI IPB", imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop", sortOrder: 2 },
  { id: "peng-3", name: "Indra Lesmana, S.T., M.Kom", role: "Manajer Sertifikasi & TUK", imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop", sortOrder: 3 },
  { id: "peng-4", name: "Dewi Lestari, S.E.", role: "Manajer Administrasi & Keuangan", imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop", sortOrder: 4 }
];

export const seedAsesors: Asesor[] = [
  { id: "as-1", name: "Dr. Eng. Ir. Herdian, M.Kom", regNumber: "MET.000.012938 2024", fields: ["Teknologi Rekayasa Perangkat Lunak", "Sistem Informasi"], imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop" },
  { id: "as-2", name: "Sofia Rahmawati, S.Kom, M.T", regNumber: "MET.000.012445 2025", fields: ["Web Development", "Mobile Computing"], imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop" },
  { id: "as-3", name: "Andri Syawaludin, M.Si", regNumber: "MET.000.018823 2023", fields: ["Digital Marketing", "Komunikasi Massa"], imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop" }
];

export const seedTuks: TUK[] = [
  { id: "tuk-1", name: "TUK Komputer Kampus Cilibende", type: "Sewaktu", address: "Gedung Lab Komputer Lt. 1, Jl. Cilibende, Bogor", imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=300&auto=format&fit=crop", capacity: 60 },
  { id: "tuk-2", name: "TUK Komunikasi Gedung Delta", type: "Sewaktu", address: "Gedung Delta Lt. 2, Jl. Cilibende, Bogor", imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=300&auto=format&fit=crop", capacity: 40 },
  { id: "tuk-3", name: "TUK Agribisnis Retail Kampus Gunung Gede", type: "Mandiri", address: "Kawasan Agribisnis SV IPB, Jl. Pajajaran, Bogor", imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=300&auto=format&fit=crop", capacity: 30 }
];

export const seedPendaftarans: Pendaftaran[] = [
  {
    id: "reg-1",
    type: "Mahasiswa",
    skemaId: "skema-1",
    skemaTitle: "Junior Web Developer",
    status: "Disetujui",
    createdAt: "2026-07-01T10:30:00Z",
    nim: "J3C114088",
    prodi: "Teknologi Rekayasa Perangkat Lunak",
    semester: 4,
    name: "Muhammad Thoriq",
    phone: "081234567890",
    email: "thoriq@apps.ipb.ac.id",
    ktpUrl: "ktp_thoriq.jpg",
    ktmUrl: "ktm_thoriq.jpg",
    fotoUrl: "foto_thoriq.jpg",
    transcriptUrl: "transcript_thoriq.pdf"
  },
  {
    id: "reg-2",
    type: "Umum",
    skemaId: "skema-2",
    skemaTitle: "Digital Marketing Specialist",
    status: "Menunggu Verifikasi",
    createdAt: "2026-07-02T14:15:00Z",
    nik: "3271029381726354",
    birthPlace: "Bogor",
    birthDate: "1999-08-12",
    gender: "Laki-laki",
    education: "S1 Manajemen",
    company: "Creative Studio Bogor",
    position: "Social Media Officer",
    address: "Jl. Raya Pajajaran No. 45, Bogor Tengah",
    name: "Rinaldi Permana",
    phone: "085711223344",
    email: "rinaldi@creativebogor.com",
    ktpUrl: "ktp_rinaldi.jpg",
    fotoUrl: "foto_rinaldi.jpg",
    ijazahUrl: "ijazah_rinaldi.pdf",
    cvUrl: "cv_rinaldi.pdf",
    docsUrl: "portfolio_rinaldi.pdf"
  },
  {
    id: "reg-3",
    type: "Mahasiswa",
    skemaId: "skema-3",
    skemaTitle: "Network Administrator",
    status: "Draft",
    createdAt: "2026-07-05T09:00:00Z",
    nim: "J3C114095",
    prodi: "Teknologi Rekayasa Jaringan",
    semester: 5,
    name: "Adelia Putri",
    phone: "089876543210",
    email: "adelia@apps.ipb.ac.id"
  }
];

export const seedLogs: AuditLog[] = [
  { id: "log-1", user: "admin@svipb.ac.id", action: "Login administrator berhasil", timestamp: "2026-07-08T04:12:00Z", ipAddress: "192.168.1.100" },
  { id: "log-2", user: "admin@svipb.ac.id", action: "Menambahkan Skema Sertifikasi Junior Web Developer", timestamp: "2026-07-08T04:15:00Z", ipAddress: "192.168.1.100" },
  { id: "log-3", user: "admin@svipb.ac.id", action: "Mengubah Status Pendaftaran ID: reg-1 menjadi 'Disetujui'", timestamp: "2026-07-08T04:30:00Z", ipAddress: "192.168.1.100" }
];

export const seedProdis: Prodi[] = [
  { id: "prodi-1", code: "INF", name: "Teknologi Informasi", department: "Teknologi Informasi" },
  { id: "prodi-2", code: "MAB", name: "Manajemen & Bisnis", department: "Bisnis & Manajemen" },
  { id: "prodi-3", code: "AKT", name: "Akuntansi", department: "Bisnis & Manajemen" },
  { id: "prodi-4", code: "PAB", name: "Pertanian & Agribisnis", department: "Pertanian & Agribisnis" },
  { id: "prodi-5", code: "KMN", name: "Komunikasi Digital dan Media", department: "Teknologi Informasi" },
  { id: "prodi-6", code: "TRPL", name: "Teknologi Rekayasa Perangkat Lunak", department: "Teknologi Informasi" },
  { id: "prodi-7", code: "TRJ", name: "Teknologi Rekayasa Jaringan", department: "Teknologi Informasi" },
  { id: "prodi-8", code: "SI", name: "Sistem Informasi", department: "Teknologi Informasi" },
  { id: "prodi-9", code: "MAG", name: "Manajemen Agribisnis", department: "Pertanian & Agribisnis" }
];

export const seedProfils: Profil[] = [
  {
    id: "main",
    aboutTitle: "Tentang LSP VOKASI IPB",
    aboutSubtitle: "Menghubungkan Kurikulum Akademik dengan Standar Kompetensi Nasional BNSP",
    aboutContent1: "Lembaga Sertifikasi Profesi VOKASI IPB (LSP VOKASI IPB) didirikan sebagai respon nyata atas tuntutan dunia industri akan lulusan pendidikan tinggi vokasi yang kompeten dan terstandardisasi. Kami merupakan LSP Pihak Kesatu (LSP-P1) berlisensi resmi dari Badan Nasional Sertifikasi Profesi (BNSP).",
    aboutContent2: "Fokus utama kami adalah menyelenggarakan asesmen kompetensi yang objektif dan independen bagi mahasiswa Sekolah Vokasi IPB, serta mitra umum strategis. Sertifikat kompetensi yang diterbitkan merupakan pengakuan legal nasional bahwa pemegangnya terampil dan siap kerja langsung di industrinya.",
    licenceNumber: "BNSP-LSP-2045-ID",
    operationalYear: "Sejak Tahun 2018",
    imageUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800&auto=format&fit=crop",
    vision: "Menjadi Lembaga Sertifikasi Profesi Pihak Kesatu yang unggul, berstandar nasional dan global dalam menjamin kompetensi lulusan pendidikan tinggi vokasi yang adaptif, terampil, berkarakter, dan berjiwa wirausaha.",
    missions: [
      "Menyelenggarakan sertifikasi kompetensi kerja berstandar SKKNI secara objektif, transparan, kredibel, dan akuntabel.",
      "Mengembangkan skema kompetensi inovatif yang selaras dengan perkembangan teknologi modern dan kebutuhan pasar industri.",
      "Meningkatkan kualitas Tempat Uji Kompetensi (TUK) serta kualitas roster Asesor bersertifikasi lisensi resmi BNSP.",
      "Membangun kerja sama strategis yang kuat dengan kementerian, BNSP, Kadin, asosiasi industri, dan para pemangku kepentingan."
    ],
    ethicsTitle: "Kode Etik Asesi & Asesor",
    ethicsDescription: "Seluruh pelaksanaan uji kompetensi di bawah pengawasan LSP VOKASI IPB mengikat Asesor dan Asesi dalam komitmen moral yang ketat, antara lain:",
    ethicsPoints: [
      "Asesor bertindak objektif, jujur, dan menjamin kerahasiaan materi uji kompetensi.",
      "Asesor dilarang menerima gratifikasi dalam bentuk apapun yang memengaruhi penilaian.",
      "Asesi wajib mematuhi seluruh tata tertib ujian dan dilarang keras melakukan plagiarisme.",
      "Setiap indikasi kecurangan akan berakibat pembatalan status kelulusan kompetensi kerja secara absolut."
    ],
    promiseTitle: "Maklumat Pelayanan",
    promiseQuotes: "Kami pimpinan dan seluruh staf pengelola LSP VOKASI IPB menyatakan sanggup menyelenggarakan pelayanan asesmen kompetensi yang bermutu tinggi, ramah, adil, transparan, dan berkeadilan sesuai ketentuan BNSP.",
    promiseDescription: "Kami menetapkan Standar Layanan Administrasi (SLA) demi kenyamanan Anda:",
    promiseSlaPoints: [
      { label: "Verifikasi Dokumen Pendaftaran", value: "Maksimal 3 Hari Kerja" },
      { label: "Penerbitan Hasil Rapat Pleno Kelulusan", value: "Maksimal 7 Hari Kerja" },
      { label: "Penanganan Pengaduan / Keluhan", value: "Tanggapan Awal 24 Jam Kerja" }
    ],
    contactAddress: "Kampus Cilibende SV IPB, Babakan, Bogor Tengah, Kota Bogor, Jawa Barat 16128",
    contactPhone: "(0251) 8376845",
    contactEmail: "lsp.sv@apps.ipb.ac.id",
    contactWhatsapp: "628123456789",
    contactMapTitle: "Sekolah Vokasi IPB Kampus Cilibende",
    contactMapAddress: "Jl. Cilibende No.1, Babakan, Bogor Tengah",
    contactMapUrl: "https://maps.google.com"
  }
];
