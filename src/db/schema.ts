import { pgTable, text, integer, boolean, timestamp, jsonb, serial } from "drizzle-orm/pg-core";

// Users table (integrated with Firebase Auth)
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  uid: text("uid").notNull().unique(), // Firebase Auth UID
  email: text("email").notNull(),
  name: text("name"),
  role: text("role").default("User"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Banners
export const banners = pgTable("banners", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  subtitle: text("subtitle").notNull(),
  imageUrl: text("image_url").notNull(),
  videoUrl: text("video_url"),
  ctaText: text("cta_text").notNull(),
  ctaLink: text("cta_link").notNull(),
});

// Stats table (single record containing active counters)
export const stats = pgTable("stats", {
  id: integer("id").primaryKey().default(1),
  skemaCount: integer("skema_count").notNull().default(0),
  asesorCount: integer("asesor_count").notNull().default(0),
  asesiCount: integer("asesi_count").notNull().default(0),
  sertifikatCount: integer("sertifikat_count").notNull().default(0),
  baseAsesiCount: integer("base_asesi_count").notNull().default(3412),
  baseSertifikatCount: integer("base_sertifikat_count").notNull().default(2982),
  baseLulusCount: integer("base_lulus_count").notNull().default(2915),
  baseVisitors: integer("base_visitors").notNull().default(12450),
});

// Skemas (schemes of competency)
export const skemas = pgTable("skemas", {
  id: text("id").primaryKey(),
  code: text("code").notNull(),
  title: text("title").notNull(),
  field: text("field").notNull(),
  type: text("type").notNull(), // Klaster, Okupasi, KKNI
  level: integer("level").notNull(),
  status: text("status").notNull(), // "Aktif" | "Nonaktif"
  units: jsonb("units").notNull().$type<{ code: string; title: string }[]>(),
  requirements: jsonb("requirements").notNull().$type<string[]>(),
  requiredDocs: jsonb("required_docs").notNull().$type<string[]>(),
  fee: integer("fee").notNull(),
  duration: text("duration").notNull(),
  schedule: text("schedule").notNull(),
  quota: integer("quota").notNull(),
  location: text("location").notNull(),
  faq: jsonb("faq").notNull().$type<{ q: string; a: string }[]>(),
});

// Jadwals (schedules)
export const jadwals = pgTable("jadwals", {
  id: text("id").primaryKey(),
  skemaId: text("skema_id").notNull(),
  skemaTitle: text("skema_title").notNull(),
  tukName: text("tuk_name").notNull(),
  date: text("date").notNull(),
  time: text("time").notNull(),
  assessors: jsonb("assessors").notNull().$type<string[]>(),
  quota: integer("quota").notNull(),
  registered: integer("registered").notNull().default(0),
  status: text("status").notNull(), // "Mendatang" | "Berjalan" | "Selesai" | "Penuh"
});

// Pendaftarans (registrations)
export const pendaftarans = pgTable("pendaftarans", {
  id: text("id").primaryKey(),
  type: text("type").notNull(), // "Mahasiswa" | "Umum"
  skemaId: text("skema_id").notNull(),
  skemaTitle: text("skema_title").notNull(),
  status: text("status").notNull(), // Draft, Menunggu Verifikasi, Disetujui, Ditolak, Terjadwal, Selesai
  createdAt: text("created_at").notNull(),
  
  // Mahasiswa fields
  nim: text("nim"),
  prodi: text("prodi"),
  semester: integer("semester"),
  
  // Umum fields
  nik: text("nik"),
  birthPlace: text("birth_place"),
  birthDate: text("birth_date"),
  gender: text("gender"),
  education: text("education"),
  company: text("company"),
  position: text("position"),
  address: text("address"),

  // Shared fields
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  
  // File uploads
  ktpUrl: text("ktp_url"),
  ktmUrl: text("ktm_url"),
  fotoUrl: text("foto_url"),
  transcriptUrl: text("transcript_url"),
  ijazahUrl: text("ijazah_url"),
  cvUrl: text("cv_url"),
  docsUrl: text("docs_url"),

  // Verification results
  adminNote: text("admin_note"),
  docChecklist: jsonb("doc_checklist").$type<Record<string, string>>(),
});

// Beritas (news/articles)
export const beritas = pgTable("beritas", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull(),
  content: text("content").notNull(),
  category: text("category").notNull(), // Berita, Artikel, Edukasi, Tips Sertifikasi
  imageUrl: text("image_url").notNull(),
  tags: jsonb("tags").notNull().$type<string[]>(),
  author: text("author").notNull(),
  createdAt: text("created_at").notNull(),
  views: integer("views").notNull().default(0),
  metaTitle: text("meta_title"),
  metaDesc: text("meta_desc"),
});

// Pengumumans (announcements)
export const pengumumans = pgTable("pengumumans", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  regNumber: text("reg_number").notNull(),
  skemaTitle: text("skema_title").notNull(),
  period: text("period").notNull(),
  status: text("status").notNull(), // "Lulus" | "Belum Kompeten" | "Menunggu"
});

// Sertifikats (certificates)
export const sertifikats = pgTable("sertifikats", {
  id: text("id").primaryKey(),
  participantName: text("participant_name").notNull(),
  certNumber: text("cert_number").notNull(),
  skemaTitle: text("skema_title").notNull(),
  issuedDate: text("issued_date").notNull(),
  expiryDate: text("expiry_date").notNull(),
  status: text("status").notNull(), // "Belum Diambil" | "Sudah Diambil"
  resiNumber: text("resi_number"),
  isValid: boolean("is_valid").notNull().default(true),
});

// Downloads
export const downloads = pgTable("downloads", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull(), // Panduan, FR.APL, Manual, SOP, SK, Peraturan, Template
  fileUrl: text("file_url").notNull(),
  fileSize: text("file_size").notNull(),
  downloadCount: integer("download_count").notNull().default(0),
  updatedAt: text("updated_at").notNull(),
});

// Galleries
export const galleries = pgTable("galleries", {
  id: text("id").primaryKey(),
  type: text("type").notNull(), // Foto, Video
  title: text("title").notNull(),
  url: text("url").notNull(),
  album: text("album").notNull(),
});

// FAQs
export const faqs = pgTable("faqs", {
  id: text("id").primaryKey(),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  category: text("category").notNull(),
});

// Testimonials
export const testimonials = pgTable("testimonials", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull(),
  company: text("company").notNull(),
  content: text("content").notNull(),
  avatarUrl: text("avatar_url").notNull(),
});

// Partners
export const partners = pgTable("partners", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  logoUrl: text("logo_url").notNull(),
});

// Pengurus (board members)
export const pengurus = pgTable("pengurus", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull(),
  imageUrl: text("image_url").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
});

// Asesors (assessors)
export const asesors = pgTable("asesors", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  regNumber: text("reg_number").notNull(),
  fields: jsonb("fields").notNull().$type<string[]>(),
  imageUrl: text("image_url").notNull(),
});

// TUK (Tempat Uji Kompetensi)
export const tuks = pgTable("tuks", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull(), // Sewaktu, Mandiri, Tercatat
  address: text("address").notNull(),
  imageUrl: text("image_url").notNull(),
  capacity: integer("capacity").notNull(),
});

// AuditLog
export const logs = pgTable("logs", {
  id: text("id").primaryKey(),
  user: text("user").notNull(),
  action: text("action").notNull(),
  timestamp: text("timestamp").notNull(),
  ipAddress: text("ip_address").notNull(),
});

// Program Studi
export const prodis = pgTable("prodis", {
  id: text("id").primaryKey(),
  code: text("code").notNull(),
  name: text("name").notNull(),
  department: text("department"),
});

// Dynamic Profile (About LSP & Visi Misi)
export const profils = pgTable("profils", {
  id: text("id").primaryKey(),
  aboutTitle: text("about_title").notNull(),
  aboutSubtitle: text("about_subtitle").notNull(),
  aboutContent1: text("about_content1").notNull(),
  aboutContent2: text("about_content2").notNull(),
  licenceNumber: text("licence_number").notNull(),
  operationalYear: text("operational_year").notNull(),
  imageUrl: text("image_url").notNull(),
  vision: text("vision").notNull(),
  missions: jsonb("missions").notNull().$type<string[]>(),
  ethicsTitle: text("ethics_title"),
  ethicsDescription: text("ethics_description"),
  ethicsPoints: jsonb("ethics_points").$type<string[]>(),
  promiseTitle: text("promise_title"),
  promiseQuotes: text("promise_quotes"),
  promiseDescription: text("promise_description"),
  promiseSlaPoints: jsonb("promise_sla_points").$type<{ label: string; value: string }[]>(),
  contactAddress: text("contact_address"),
  contactPhone: text("contact_phone"),
  contactEmail: text("contact_email"),
  contactWhatsapp: text("contact_whatsapp"),
  contactMapTitle: text("contact_map_title"),
  contactMapAddress: text("contact_map_address"),
  contactMapUrl: text("contact_map_url"),
});
