export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  videoUrl?: string;
  ctaText: string;
  ctaLink: string;
}

export interface Statistics {
  skemaCount: number;
  asesorCount: number;
  asesiCount: number;
  sertifikatCount: number;
  lulusCount: number;
  visitors: number;
  sertifikatDiambilCount?: number;
  sertifikatBelumDiambilCount?: number;
  graduationRate?: number;
  completedAsesiCount?: number;
}

export interface Skema {
  id: string;
  code: string;
  title: string;
  field: string;
  type: string; // e.g. "Klaster", "Okupasi", "KKNI"
  level: number;
  status: "Aktif" | "Nonaktif";
  units: { code: string; title: string }[];
  requirements: string[];
  requiredDocs: string[];
  fee: number;
  duration: string; // e.g., "1 Hari"
  schedule: string;
  quota: number;
  location: string;
  faq: { q: string; a: string }[];
}

export interface Jadwal {
  id: string;
  skemaId: string;
  skemaTitle: string;
  tukName: string;
  date: string;
  time: string;
  assessors: string[];
  quota: number;
  registered: number;
  status: "Mendatang" | "Berjalan" | "Selesai" | "Penuh";
}

export interface Pendaftaran {
  id: string;
  type: "Mahasiswa" | "Umum";
  skemaId: string;
  skemaTitle: string;
  status: "Draft" | "Menunggu Verifikasi" | "Disetujui" | "Ditolak" | "Terjadwal" | "Selesai";
  createdAt: string;
  
  // Mahasiswa fields
  nim?: string;
  prodi?: string;
  semester?: number;
  
  // Umum fields
  nik?: string;
  birthPlace?: string;
  birthDate?: string;
  gender?: string;
  education?: string;
  company?: string;
  position?: string;
  address?: string;

  // Shared fields
  name: string;
  phone: string;
  email: string;
  
  // File uploads (url or filenames)
  ktpUrl?: string;
  ktmUrl?: string;
  fotoUrl?: string;
  transcriptUrl?: string;
  ijazahUrl?: string;
  cvUrl?: string;
  docsUrl?: string;

  // Verification
  adminNote?: string;
  docChecklist?: Record<string, string>;
}

export interface Berita {
  id: string;
  title: string;
  slug: string;
  content: string;
  category: "Berita" | "Artikel" | "Edukasi" | "Tips Sertifikasi";
  imageUrl: string;
  tags: string[];
  author: string;
  createdAt: string;
  views: number;
  metaTitle?: string;
  metaDesc?: string;
}

export interface Pengumuman {
  id: string;
  name: string;
  regNumber: string;
  skemaTitle: string;
  period: string; // e.g., "Juli 2026"
  status: "Kompeten" | "Belum Kompeten" | "Menunggu" | "Lulus";
}

export interface Sertifikat {
  id: string;
  participantName: string;
  certNumber: string;
  skemaTitle: string;
  issuedDate: string;
  expiryDate: string;
  status: "Belum Diambil" | "Sudah Diambil" | "Menunggu" | "Sudah Terbit";
  resiNumber?: string;
  isValid: boolean;
}

export interface DownloadDoc {
  id: string;
  title: string;
  category: "Panduan" | "FR.APL" | "Manual" | "SOP" | "SK" | "Peraturan" | "Template";
  fileUrl: string;
  fileSize: string;
  downloadCount: number;
  updatedAt: string;
}

export interface Gallery {
  id: string;
  type: "Foto" | "Video";
  title: string;
  url: string;
  album: string;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string; // e.g. "Alumni SV IPB - Asesi Skema Programmer"
  company: string;
  content: string;
  avatarUrl: string;
}

export interface Partner {
  id: string;
  name: string;
  logoUrl: string;
}

export interface Pengurus {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  sortOrder: number;
}

export interface Asesor {
  id: string;
  name: string;
  regNumber: string;
  fields: string[];
  imageUrl: string;
}

export interface TUK {
  id: string;
  name: string;
  type: "Sewaktu" | "Mandiri" | "Tercatat";
  address: string;
  imageUrl: string;
  capacity: number;
}

export interface AuditLog {
  id: string;
  user: string;
  action: string;
  timestamp: string;
  ipAddress: string;
}

export interface Prodi {
  id: string;
  code: string;
  name: string;
  department?: string;
}

export interface Profil {
  id: string;
  aboutTitle: string;
  aboutSubtitle: string;
  aboutContent1: string;
  aboutContent2: string;
  licenceNumber: string;
  operationalYear: string;
  imageUrl: string;
  vision: string;
  missions: string[];
  ethicsTitle?: string;
  ethicsDescription?: string;
  ethicsPoints?: string[];
  promiseTitle?: string;
  promiseQuotes?: string;
  promiseDescription?: string;
  promiseSlaPoints?: { label: string; value: string }[];
  contactAddress?: string;
  contactPhone?: string;
  contactEmail?: string;
  contactWhatsapp?: string;
  contactMapTitle?: string;
  contactMapAddress?: string;
  contactMapUrl?: string;
}
