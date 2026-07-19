import { z } from "zod";

// --- AUTH SCHEMAS ---
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email wajib diisi" })
    .email({ message: "Format email tidak valid" }),
  password: z
    .string()
    .min(6, { message: "Password minimal terdiri dari 6 karakter" }),
});

// --- PENDAFTARAN SCHEMA ---
export const pendaftaranBaseSchema = z.object({
  type: z.enum(["Mahasiswa", "Umum"], {
    message: "Tipe pendaftar tidak valid (harus Mahasiswa atau Umum)",
  }),
  skemaId: z.string().min(1, { message: "Skema wajib dipilih" }),
  skemaTitle: z.string().min(1, { message: "Judul skema wajib diisi" }),
  name: z
    .string()
    .min(3, { message: "Nama lengkap minimal terdiri dari 3 karakter" }),
  phone: z
    .string()
    .min(8, { message: "Nomor telepon minimal terdiri dari 8 digit" }),
  email: z
    .string()
    .min(1, { message: "Alamat email wajib diisi" })
    .email({ message: "Format email tidak valid" }),
  status: z.string().optional(),
  
  // Mahasiswa fields
  nim: z.string().optional(),
  prodi: z.string().optional(),
  semester: z.union([z.number(), z.string()]).optional(),
  
  // Umum fields
  nik: z.string().optional(),
  birthPlace: z.string().optional(),
  birthDate: z.string().optional(),
  gender: z.string().optional(),
  education: z.string().optional(),
  company: z.string().optional(),
  position: z.string().optional(),
  address: z.string().optional(),

  // File fields (URLs)
  ktpUrl: z.string().optional().nullable(),
  ktmUrl: z.string().optional().nullable(),
  fotoUrl: z.string().optional().nullable(),
  transcriptUrl: z.string().optional().nullable(),
  ijazahUrl: z.string().optional().nullable(),
  cvUrl: z.string().optional().nullable(),
  docsUrl: z.string().optional().nullable(),
  adminNote: z.string().optional().nullable(),
  docChecklist: z.record(z.string(), z.string()).optional().nullable(),
});

export const pendaftaranSchema = pendaftaranBaseSchema.superRefine((data, ctx) => {
    if (data.type === "Mahasiswa") {
      if (!data.nim || data.nim.trim().length < 5) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "NIM wajib diisi dengan minimal 5 karakter",
          path: ["nim"],
        });
      }
      if (!data.prodi || data.prodi.trim().length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Program Studi wajib dipilih",
          path: ["prodi"],
        });
      }
      if (data.semester === undefined || data.semester === null || String(data.semester).trim() === "") {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Semester wajib diisi",
          path: ["semester"],
        });
      } else {
        const semNum = Number(data.semester);
        if (isNaN(semNum) || semNum < 1 || semNum > 14) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Semester harus berupa angka antara 1 sampai 14",
            path: ["semester"],
          });
        }
      }
    } else if (data.type === "Umum") {
      if (!data.nik || !/^\d{16}$/.test(data.nik.trim())) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "NIK wajib diisi dengan tepat 16 digit angka",
          path: ["nik"],
        });
      }
      if (!data.birthPlace || data.birthPlace.trim().length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Tempat lahir wajib diisi",
          path: ["birthPlace"],
        });
      }
      if (!data.birthDate || data.birthDate.trim().length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Tanggal lahir wajib diisi",
          path: ["birthDate"],
        });
      }
      if (!data.gender || data.gender.trim().length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Jenis kelamin wajib dipilih",
          path: ["gender"],
        });
      }
      if (!data.education || data.education.trim().length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Pendidikan terakhir wajib dipilih",
          path: ["education"],
        });
      }
      if (!data.company || data.company.trim().length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Nama instansi/perusahaan wajib diisi",
          path: ["company"],
        });
      }
      if (!data.position || data.position.trim().length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Jabatan/posisi wajib diisi",
          path: ["position"],
        });
      }
      if (!data.address || data.address.trim().length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Alamat lengkap wajib diisi",
          path: ["address"],
        });
      }
    }
  });


// --- CMS COLLECTION SCHEMAS ---

export const bannerSchema = z.object({
  title: z.string().min(2, { message: "Judul banner terlalu pendek" }),
  subtitle: z.string().min(2, { message: "Sub-judul banner terlalu pendek" }),
  imageUrl: z.string().url({ message: "URL gambar tidak valid" }),
  videoUrl: z.string().optional().nullable(),
  ctaText: z.string().min(1, { message: "Teks tombol wajib diisi" }),
  ctaLink: z.string().min(1, { message: "Link tombol wajib diisi" }),
});

export const faqSchema = z.object({
  question: z.string().min(5, { message: "Pertanyaan terlalu pendek" }),
  answer: z.string().min(3, { message: "Jawaban terlalu pendek" }),
  category: z.string().min(2, { message: "Kategori terlalu pendek" }),
});

export const partnerSchema = z.object({
  name: z.string().min(2, { message: "Nama mitra terlalu pendek" }),
  logoUrl: z.string().url({ message: "URL logo tidak valid" }),
});

export const testimonialSchema = z.object({
  name: z.string().min(2, { message: "Nama terlalu pendek" }),
  role: z.string().min(2, { message: "Peran/Jabatan terlalu pendek" }),
  company: z.string().min(2, { message: "Instansi terlalu pendek" }),
  content: z.string().min(10, { message: "Isi testimoni minimal 10 karakter" }),
  avatarUrl: z.string().url({ message: "URL foto tidak valid" }),
});

export const downloadSchema = z.object({
  title: z.string().min(3, { message: "Nama dokumen terlalu pendek" }),
  category: z.string().min(1, { message: "Kategori wajib diisi" }),
  fileUrl: z.string().min(1, { message: "File dokumen wajib diunggah" }),
  fileSize: z.string().optional().default("1.0 MB"),
  downloadCount: z.coerce.number().optional().default(0),
  updatedAt: z.string().optional(),
});

export const gallerySchema = z.object({
  type: z.enum(["Foto", "Video"], { message: "Tipe galeri harus Foto atau Video" }),
  title: z.string().min(2, { message: "Judul terlalu pendek" }),
  url: z.string().min(1, { message: "URL wajib diisi" }),
  album: z.string().min(2, { message: "Nama album terlalu pendek" }),
});

export const pengurusSchema = z.object({
  name: z.string().min(3, { message: "Nama terlalu pendek" }),
  role: z.string().min(2, { message: "Jabatan terlalu pendek" }),
  imageUrl: z.string().min(1, { message: "Foto wajib diunggah" }),
  sortOrder: z.coerce.number().optional().default(0),
});

export const asesorSchema = z.object({
  name: z.string().min(3, { message: "Nama terlalu pendek" }),
  regNumber: z.string().min(4, { message: "No. Registrasi terlalu pendek" }),
  fields: z.union([z.array(z.string()), z.string().transform(val => val.split(",").map(s => s.trim()))]),
  imageUrl: z.string().min(1, { message: "Foto profil wajib diunggah" }),
});

export const prodiSchema = z.object({
  code: z.string().min(2, { message: "Kode prodi terlalu pendek" }),
  name: z.string().min(3, { message: "Nama Program Studi terlalu pendek" }),
  department: z.string().optional().nullable(),
});

export const tukSchema = z.object({
  name: z.string().min(3, { message: "Nama TUK terlalu pendek" }),
  type: z.enum(["Sewaktu", "Mandiri", "Tercatat"], { message: "Tipe TUK tidak valid" }),
  address: z.string().min(5, { message: "Alamat terlalu pendek" }),
  imageUrl: z.string().min(1, { message: "Gambar lokasi wajib diunggah" }),
  capacity: z.coerce.number().min(1, { message: "Kapasitas asesi minimal 1" }),
});

export const beritaSchema = z.object({
  title: z.string().min(5, { message: "Judul berita terlalu pendek" }),
  content: z.string().min(10, { message: "Konten terlalu pendek" }),
  category: z.string().min(1, { message: "Kategori berita wajib dipilih" }),
  imageUrl: z.string().min(1, { message: "Gambar sampul wajib diunggah" }),
  tags: z.array(z.string()).optional().default(["LSP SV IPB"]),
  author: z.string().optional().default("Admin LSP SV IPB"),
  views: z.coerce.number().optional().default(0),
  metaTitle: z.string().optional().nullable(),
  metaDesc: z.string().optional().nullable(),
});

export const pengumumanSchema = z.object({
  name: z.string().min(2, { message: "Nama terlalu pendek" }),
  regNumber: z.string().min(4, { message: "Nomor registrasi terlalu pendek" }),
  skemaTitle: z.string().min(1, { message: "Judul skema wajib diisi" }),
  period: z.string().min(2, { message: "Periode lulus wajib diisi" }),
  status: z.enum(["Lulus", "Belum Kompeten", "Menunggu"], { message: "Status tidak valid" }),
});

export const sertifikatSchema = z.object({
  participantName: z.string().min(2, { message: "Nama terlalu pendek" }),
  certNumber: z.string().min(5, { message: "Nomor sertifikat terlalu pendek" }),
  skemaTitle: z.string().min(1, { message: "Judul skema wajib diisi" }),
  issuedDate: z.string().min(1, { message: "Tanggal terbit wajib diisi" }),
  expiryDate: z.string().min(1, { message: "Tanggal kadaluarsa wajib diisi" }),
  status: z.enum(["Belum Diambil", "Sudah Diambil"], { message: "Status tidak valid" }),
  resiNumber: z.string().optional().nullable(),
  isValid: z.boolean().optional().default(true),
});

export const skemaSchema = z.object({
  code: z.string().min(3, { message: "Kode terlalu pendek" }),
  title: z.string().min(4, { message: "Judul terlalu pendek" }),
  field: z.string().min(2, { message: "Bidang keahlian terlalu pendek" }),
  type: z.enum(["Klaster", "Okupasi", "KKNI"], { message: "Jenis skema tidak valid" }),
  level: z.coerce.number().min(1).max(9),
  status: z.enum(["Aktif", "Nonaktif"], { message: "Status wajib aktif/nonaktif" }),
  units: z.array(z.object({
    code: z.string().min(1, "Kode unit wajib diisi"),
    title: z.string().min(1, "Judul unit wajib diisi")
  })).min(1, "Minimal harus ada 1 Unit Kompetensi"),
  requirements: z.array(z.string()).default([]),
  requiredDocs: z.array(z.string()).default([]),
  fee: z.coerce.number().min(0),
  duration: z.string().default("1 Hari"),
  schedule: z.string().default("Sesuai Jadwal TUK"),
  quota: z.coerce.number().default(20),
  location: z.string().default("Kampus SV IPB"),
  faq: z.array(z.object({
    q: z.string(),
    a: z.string()
  })).default([]),
});

export const jadwalSchema = z.object({
  skemaId: z.string().min(1),
  skemaTitle: z.string().min(1),
  tukName: z.string().min(1),
  date: z.string().min(1),
  time: z.string().min(1),
  assessors: z.union([z.array(z.string()), z.string().transform(val => val.split(",").map(s => s.trim()))]),
  quota: z.coerce.number().default(20),
  registered: z.coerce.number().optional().default(0),
  status: z.enum(["Mendatang", "Berjalan", "Selesai", "Penuh"]).default("Mendatang"),
});

export const profilSchema = z.object({
  aboutTitle: z.string().min(2),
  aboutSubtitle: z.string().min(2),
  aboutContent1: z.string().min(10),
  aboutContent2: z.string().min(10),
  licenceNumber: z.string().min(2),
  operationalYear: z.string().min(4),
  imageUrl: z.string().url(),
  vision: z.string().min(10),
  missions: z.array(z.string()).default([]),
  ethicsTitle: z.string().optional().nullable(),
  ethicsDescription: z.string().optional().nullable(),
  ethicsPoints: z.array(z.string()).optional().default([]),
  promiseTitle: z.string().optional().nullable(),
  promiseQuotes: z.string().optional().nullable(),
  promiseDescription: z.string().optional().nullable(),
  promiseSlaPoints: z.array(z.object({ label: z.string(), value: z.string() })).optional().default([]),
  contactAddress: z.string().optional().nullable(),
  contactPhone: z.string().optional().nullable(),
  contactEmail: z.string().optional().nullable(),
  contactWhatsapp: z.string().optional().nullable(),
  contactMapTitle: z.string().optional().nullable(),
  contactMapAddress: z.string().optional().nullable(),
  contactMapUrl: z.string().optional().nullable(),
});

// --- ROUTE MAP FOR CMS VALIDATIONS ---
export const cmsSchemaMap: Record<string, z.ZodTypeAny> = {
  banners: bannerSchema,
  faqs: faqSchema,
  partners: partnerSchema,
  testimonials: testimonialSchema,
  downloads: downloadSchema,
  galleries: gallerySchema,
  pengurus: pengurusSchema,
  asesors: asesorSchema,
  prodis: prodiSchema,
  tuks: tukSchema,
  beritas: beritaSchema,
  pengumumans: pengumumanSchema,
  sertifikats: sertifikatSchema,
  skemas: skemaSchema,
  jadwals: jadwalSchema,
  profils: profilSchema,
};

/**
 * Utility to validate request body using specific Zod schema.
 */
export function validateBody<T>(schema: z.Schema<T>, data: unknown): { success: true; data: T } | { success: false; errors: Record<string, string> } {
  const result = schema.safeParse(data);
  if (result.success) {
    return { success: true, data: result.data };
  } else {
    const errors: Record<string, string> = {};
    for (const issue of result.error.issues) {
      const path = issue.path.join(".");
      errors[path || "error"] = issue.message;
    }
    return { success: false, errors };
  }
}
