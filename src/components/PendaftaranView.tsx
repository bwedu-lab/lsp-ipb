import { useState, ChangeEvent } from "react";
import {
  FileText,
  User,
  Phone,
  Mail,
  GraduationCap,
  Briefcase,
  MapPin,
  Upload,
  CheckCircle,
  Clock,
  Printer,
  ChevronRight,
  ArrowLeft,
  X,
  FileCheck,
  Loader2
} from "lucide-react";
import { Skema, Pendaftaran } from "../types";

interface PendaftaranViewProps {
  skemas: Skema[];
  selectedSkema: Skema | null;
  onSubmitRegistration: (data: any) => Promise<any>;
  onNavigateToHome: () => void;
}

export default function PendaftaranView({
  skemas,
  selectedSkema,
  onSubmitRegistration,
  onNavigateToHome
}: PendaftaranViewProps) {
  const [regType, setRegType] = useState<"Mahasiswa" | "Umum">("Mahasiswa");
  const [activeStep, setActiveStep] = useState(1);
  const [targetSkema, setTargetSkema] = useState<Skema | null>(selectedSkema);

  // Form Field States
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    nim: "",
    prodi: "",
    semester: 4,
    nik: "",
    birthPlace: "",
    birthDate: "",
    gender: "Laki-laki",
    education: "D3",
    company: "",
    position: "",
    address: ""
  });

  // Upload States (real files)
  const [uploads, setUploads] = useState<Record<string, { name: string; size: string; url: string }>>({});
  const [uploadingKeys, setUploadingKeys] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedReg, setCompletedReg] = useState<Pendaftaran | null>(null);

  const handleInputChange = (field: string, val: any) => {
    setFormData((prev) => ({ ...prev, [field]: val }));
  };

  const handleRealUpload = async (docKey: string, e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      // Check file size (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        alert("Ukuran file maksimal 2MB!");
        return;
      }

      setUploadingKeys((prev) => ({ ...prev, [docKey]: true }));

      const data = new FormData();
      data.append("file", file);

      try {
        const response = await fetch("/api/upload", {
          method: "POST",
          body: data,
        });
        const result = await response.json();
        if (result.success && result.url) {
          setUploads((prev) => ({
            ...prev,
            [docKey]: {
              name: result.name,
              size: result.size,
              url: result.url,
            },
          }));
        } else {
          alert(`Gagal mengunggah file: ${result.error || "Unknown error"}`);
        }
      } catch (err) {
        console.error(err);
        alert("Gagal mengunggah file ke server.");
      } finally {
        setUploadingKeys((prev) => ({ ...prev, [docKey]: false }));
      }
    }
  };

  const handleRemoveUpload = (docKey: string) => {
    setUploads((prev) => {
      const copy = { ...prev };
      delete copy[docKey];
      return copy;
    });
  };

  const executeSubmit = async () => {
    if (!targetSkema) {
      alert("Silakan pilih skema sertifikasi terlebih dahulu!");
      return;
    }

    setIsSubmitting(true);
    
    // Construct payload based on regType
    const payload: any = {
      type: regType,
      skemaId: targetSkema.id,
      skemaTitle: targetSkema.title,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      status: "Menunggu Verifikasi"
    };

    if (regType === "Mahasiswa") {
      payload.nim = formData.nim;
      payload.prodi = formData.prodi;
      payload.semester = Number(formData.semester);
      payload.ktpUrl = uploads.ktp?.url || "/uploads/KTP_Mahasiswa_SV.jpg";
      payload.ktmUrl = uploads.ktm?.url || "/uploads/KTM_SV_IPB.jpg";
      payload.fotoUrl = uploads.foto?.url || "/uploads/Pas_Foto_Formal.jpg";
      payload.transcriptUrl = uploads.transcript?.url || "/uploads/Transkrip_Akademik.pdf";
    } else {
      payload.nik = formData.nik;
      payload.birthPlace = formData.birthPlace;
      payload.birthDate = formData.birthDate;
      payload.gender = formData.gender;
      payload.education = formData.education;
      payload.company = formData.company;
      payload.position = formData.position;
      payload.address = formData.address;
      payload.ktpUrl = uploads.ktp?.url || "/uploads/KTP_Umum.jpg";
      payload.fotoUrl = uploads.foto?.url || "/uploads/Pas_Foto_Umum.jpg";
      payload.ijazahUrl = uploads.ijazah?.url || "/uploads/Ijazah_Terakhir.pdf";
      payload.cvUrl = uploads.cv?.url || "/uploads/CV_Curriculum_Vitae.pdf";
      payload.docsUrl = uploads.docs?.url || "/uploads/Portofolio_Berkas.pdf";
    }

    try {
      const result = await onSubmitRegistration(payload);
      if (result.success && result.registration) {
        setCompletedReg(result.registration);
        setActiveStep(4);
      } else if (result.errors) {
        const errorMsg = Object.entries(result.errors)
          .map(([_, msg]) => `- ${msg}`)
          .join("\n");
        alert(`Pendaftaran gagal karena kesalahan validasi:\n${errorMsg}`);
      } else {
        alert("Terjadi kesalahan saat memproses pendaftaran. Silakan coba kembali.");
      }
    } catch (err) {
      console.error(err);
      alert("Gagal terhubung dengan server LSP SV IPB.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = [
    { num: 1, label: "Tipe & Skema" },
    { num: 2, label: "Biodata Asesi" },
    { num: 3, label: "Unggah Berkas" },
    { num: 4, label: "Selesai" }
  ];

  return (
    <div id="pendaftaran-container" className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      
      {/* 1. PROGRESS STEPS BAR */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-3xl shadow-sm">
        <div className="flex items-center justify-between">
          {steps.map((s, idx) => (
            <div key={s.num} className="flex items-center flex-1 last:flex-none">
              <div className="flex items-center gap-3">
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    activeStep >= s.num
                      ? "bg-ipb-blue-600 text-white shadow-lg shadow-ipb-blue-500/10"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-455"
                  }`}
                >
                  {s.num}
                </span>
                <span
                  className={`text-xs font-bold hidden sm:inline ${
                    activeStep >= s.num ? "text-slate-800 dark:text-white" : "text-slate-455"
                  }`}
                >
                  {s.label}
                </span>
              </div>
              {idx < steps.length - 1 && (
                <div
                  className={`h-0.5 flex-1 mx-4 rounded ${
                    activeStep > s.num ? "bg-ipb-blue-600" : "bg-slate-100 dark:bg-slate-800"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 2. FORM CONTENTS */}
      {activeStep === 1 && (
        <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-8 rounded-3xl shadow-sm space-y-8 animate-fade-in">
          <div>
            <h2 className="text-xl font-extrabold text-slate-950 dark:text-white mb-2">Pilih Tipe & Skema Kompetensi</h2>
            <p className="text-xs text-slate-500">Tentukan status pendaftaran Anda dan pilih skema sertifikasi kompetensi BNSP yang ingin Anda ambil.</p>
          </div>

          {/* Registration Type Toggle */}
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => {
                setRegType("Mahasiswa");
                handleInputChange("prodi", "Teknologi Rekayasa Perangkat Lunak");
              }}
              className={`p-6 border rounded-3xl text-left cursor-pointer transition-all min-h-[140px] flex flex-col justify-between ${
                regType === "Mahasiswa"
                  ? "border-ipb-blue-600 bg-ipb-blue-50/20 dark:bg-slate-850/50 shadow-md"
                  : "border-slate-150 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850"
              }`}
            >
              <GraduationCap className={`w-8 h-8 ${regType === "Mahasiswa" ? "text-ipb-blue-600" : "text-slate-400"}`} />
              <div>
                <h3 className="text-sm font-bold text-slate-950 dark:text-white">Mahasiswa SV IPB</h3>
                <p className="text-[10px] text-slate-500 mt-1">Menggunakan NIM IPB aktif, mendapatkan subsidi/biaya khusus program studi.</p>
              </div>
            </button>

            <button
              type="button"
              disabled={true}
              className="p-6 border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900/60 text-slate-400 dark:text-slate-500 rounded-3xl text-left cursor-not-allowed opacity-75 transition-all flex flex-col justify-between min-h-[140px]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Briefcase className="w-8 h-8 text-slate-400 dark:text-slate-600" />
                  <span className="text-[10px] font-black text-rose-500 bg-rose-50 dark:bg-rose-950/30 px-2 py-0.5 rounded-md uppercase tracking-wider">
                    Nonaktif
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-400 dark:text-slate-500 mt-2">
                  Peserta Umum / Alumni
                </h3>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">
                  Untuk profesional, alumni IPB, dan praktisi industri yang mendaftar mandiri.
                </p>
              </div>
              <p className="text-[9px] font-medium text-slate-400 dark:text-slate-500 italic mt-3">
                *Pendaftaran kategori umum saat ini ditutup sementara
              </p>
            </button>
          </div>

          {/* Schema Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase">Pilih Skema Sertifikasi</label>
            <select
              value={targetSkema ? targetSkema.id : ""}
              onChange={(e) => {
                const found = skemas.find((s) => s.id === e.target.value);
                setTargetSkema(found || null);
              }}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-850 border border-slate-205 dark:border-slate-700 rounded-[10px] text-xs font-semibold focus:border-ipb-blue-500 focus:ring-2 focus:ring-ipb-blue-500/20 outline-none transition-all"
            >
              <option value="">-- Pilih Skema Sertifikasi --</option>
              {skemas.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.code} - {s.title} (Rp {s.fee.toLocaleString("id-ID")})
                </option>
              ))}
            </select>
          </div>

          <div className="flex justify-between pt-4 border-t border-slate-55 dark:border-slate-800">
            <button
              onClick={onNavigateToHome}
              className="px-5 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-705 dark:text-slate-200 text-xs font-bold rounded-xl cursor-pointer min-h-[38px] flex items-center justify-center"
            >
              Batal
            </button>
            <button
              onClick={() => {
                if (!targetSkema) {
                  alert("Anda belum memilih Skema Sertifikasi!");
                  return;
                }
                setActiveStep(2);
              }}
              className="px-5 py-2.5 bg-ipb-blue-600 hover:bg-ipb-blue-750 text-white text-xs font-bold rounded-xl shadow-md cursor-pointer flex items-center gap-1.5 min-h-[38px]"
            >
              Lanjutkan Biodata
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {activeStep === 2 && (
        <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-8 rounded-3xl shadow-sm space-y-6 animate-fade-in">
          <div>
            <h2 className="text-xl font-extrabold text-slate-950 dark:text-white mb-2">Biodata Lengkap Calon Asesi</h2>
            <p className="text-xs text-slate-500">Lengkapi data pribadi secara akurat untuk mempermudah pencetakan blanko sertifikat kompetensi BNSP.</p>
          </div>

          {/* SHARED FORM FIELDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase">Nama Lengkap (Sesuai KTP)</label>
              <input
                type="text"
                required
                placeholder="cth: Ahmad Fauzi"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-[10px] text-xs outline-none focus:border-ipb-blue-500 focus:ring-2 focus:ring-ipb-blue-500/20 transition-all"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase">Nomor HP / WhatsApp</label>
              <input
                type="tel"
                required
                placeholder="cth: 0812XXXXXXXX"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-[10px] text-xs outline-none focus:border-ipb-blue-500 focus:ring-2 focus:ring-ipb-blue-500/20 transition-all"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase">Alamat Email</label>
              <input
                type="email"
                required
                placeholder="cth: asesi@svipb.ac.id"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-[10px] text-xs outline-none focus:border-ipb-blue-500 focus:ring-2 focus:ring-ipb-blue-500/20 transition-all"
              />
            </div>

            {/* STUDENT SPECIFIC FIELDS */}
            {regType === "Mahasiswa" && (
              <>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">NIM (Nomor Induk Mahasiswa)</label>
                  <input
                    type="text"
                    placeholder="cth: J3C114088"
                    value={formData.nim}
                    onChange={(e) => handleInputChange("nim", e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-[10px] text-xs outline-none focus:border-ipb-blue-500 focus:ring-2 focus:ring-ipb-blue-500/20 transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Program Studi (Sekolah Vokasi IPB)</label>
                  <select
                    value={formData.prodi}
                    onChange={(e) => handleInputChange("prodi", e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-[10px] text-xs outline-none focus:border-ipb-blue-500 focus:ring-2 focus:ring-ipb-blue-500/20 transition-all"
                  >
                    <option value="Teknologi Rekayasa Perangkat Lunak">Teknologi Rekayasa Perangkat Lunak</option>
                    <option value="Teknologi Rekayasa Jaringan">Teknologi Rekayasa Jaringan</option>
                    <option value="Komunikasi Digital dan Media">Komunikasi Digital dan Media</option>
                    <option value="Akuntansi">Akuntansi</option>
                    <option value="Manajemen Agribisnis">Manajemen Agribisnis</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Semester Aktif</label>
                  <select
                    value={formData.semester}
                    onChange={(e) => handleInputChange("semester", e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-[10px] text-xs outline-none focus:border-ipb-blue-500 focus:ring-2 focus:ring-ipb-blue-500/20 transition-all"
                  >
                    <option value="4">Semester 4 (D3/D4)</option>
                    <option value="5">Semester 5 (D3/D4)</option>
                    <option value="6">Semester 6 (D3/D4)</option>
                  </select>
                </div>
              </>
            )}

            {/* PUBLIC SPECIFIC FIELDS */}
            {regType === "Umum" && (
              <>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">NIK (Nomor Induk Kependudukan)</label>
                  <input
                    type="text"
                    maxLength={16}
                    placeholder="cth: 32710XXXXXXXXXXX"
                    value={formData.nik}
                    onChange={(e) => handleInputChange("nik", e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-[10px] text-xs outline-none focus:border-ipb-blue-500 focus:ring-2 focus:ring-ipb-blue-500/20 transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Tempat Lahir</label>
                  <input
                    type="text"
                    placeholder="cth: Bogor"
                    value={formData.birthPlace}
                    onChange={(e) => handleInputChange("birthPlace", e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-[10px] text-xs outline-none focus:border-ipb-blue-500 focus:ring-2 focus:ring-ipb-blue-500/20 transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Tanggal Lahir</label>
                  <input
                    type="date"
                    value={formData.birthDate}
                    onChange={(e) => handleInputChange("birthDate", e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-[10px] text-xs outline-none focus:border-ipb-blue-500 focus:ring-2 focus:ring-ipb-blue-500/20 transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Jenis Kelamin</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => handleInputChange("gender", e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-[10px] text-xs outline-none focus:border-ipb-blue-500 focus:ring-2 focus:ring-ipb-blue-500/20 transition-all"
                  >
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Pendidikan Terakhir</label>
                  <select
                    value={formData.education}
                    onChange={(e) => handleInputChange("education", e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-[10px] text-xs outline-none focus:border-ipb-blue-500 focus:ring-2 focus:ring-ipb-blue-500/20 transition-all"
                  >
                    <option value="SMA/SMK">SMA / SMK Sederajat</option>
                    <option value="D3">Diploma III (D3)</option>
                    <option value="D4/S1">Sarjana Terapan / Sarjana (D4/S1)</option>
                    <option value="Pascasarjana">Pascasarjana (S2/S3)</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Instansi / Perusahaan</label>
                  <input
                    type="text"
                    placeholder="cth: PT Maju Jaya"
                    value={formData.company}
                    onChange={(e) => handleInputChange("company", e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-[10px] text-xs outline-none focus:border-ipb-blue-500 focus:ring-2 focus:ring-ipb-blue-500/20 transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Jabatan</label>
                  <input
                    type="text"
                    placeholder="cth: IT Support"
                    value={formData.position}
                    onChange={(e) => handleInputChange("position", e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-[10px] text-xs outline-none focus:border-ipb-blue-500 focus:ring-2 focus:ring-ipb-blue-500/20 transition-all"
                  />
                </div>
              </>
            )}
          </div>

          {regType === "Umum" && (
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase">Alamat Domisili Lengkap</label>
              <textarea
                placeholder="Tuliskan alamat tinggal lengkap..."
                value={formData.address}
                onChange={(e) => handleInputChange("address", e.target.value)}
                rows={3}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-[10px] text-xs outline-none focus:border-ipb-blue-500 focus:ring-2 focus:ring-ipb-blue-500/20 transition-all"
              />
            </div>
          )}

          <div className="flex justify-between pt-4 border-t border-slate-55 dark:border-slate-800">
            <button
              onClick={() => setActiveStep(1)}
              className="px-5 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-705 dark:text-slate-200 text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer min-h-[38px] justify-center"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali
            </button>
            <button
              onClick={() => {
                if (!formData.name || !formData.email || !formData.phone) {
                  alert("Harap lengkapi semua field utama (Nama, Email, HP)!");
                  return;
                }
                setActiveStep(3);
              }}
              className="px-5 py-2.5 bg-ipb-blue-600 hover:bg-ipb-blue-750 text-white text-xs font-bold rounded-xl shadow-md cursor-pointer flex items-center gap-1.5 min-h-[38px] justify-center"
            >
              Lanjutkan Berkas
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {activeStep === 3 && (
        <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-8 rounded-3xl shadow-sm space-y-6 animate-fade-in">
          <div>
            <h2 className="text-xl font-extrabold text-slate-950 dark:text-white mb-2">Unggah Dokumen Pendukung Persyaratan</h2>
            <p className="text-xs text-slate-500">Materi diunggah dalam format gambar (JPG/PNG) atau PDF maksimal 2MB per file.</p>
          </div>

          <div className="space-y-4">
            
            {/* KTP Dropzone */}
            <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 hover:border-ipb-blue-500/50 transition-colors flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <FileCheck className="w-8 h-8 text-ipb-blue-500" />
                <div>
                  <h4 className="text-xs font-extrabold text-slate-800 dark:text-white leading-none">Foto KTP / Kartu Identitas</h4>
                  <p className="text-[10px] text-slate-400 mt-1">Wajib bagi seluruh calon asesi.</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {uploadingKeys.ktp ? (
                  <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-550 rounded-lg text-[10px] font-bold">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-ipb-blue-600" />
                    <span>Mengunggah...</span>
                  </div>
                ) : uploads.ktp ? (
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-ipb-blue-50 dark:bg-slate-800 text-ipb-blue-600 dark:text-ipb-blue-400 rounded-lg text-[10px] font-bold">
                    <span className="truncate max-w-[150px]">{uploads.ktp.name} ({uploads.ktp.size})</span>
                    <button onClick={() => handleRemoveUpload("ktp")} className="p-0.5 hover:bg-ipb-blue-100 dark:hover:bg-slate-700 rounded text-rose-650 cursor-pointer"><X className="w-3.5 h-3.5" /></button>
                  </div>
                ) : (
                  <label className="px-4 py-2.5 bg-white dark:bg-slate-805 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-750 text-xs font-bold rounded-xl cursor-pointer flex items-center gap-1.5 shadow-sm min-h-[38px]">
                    <Upload className="w-4 h-4" /> Pilih File
                    <input type="file" accept="image/*,application/pdf" className="hidden" onChange={(e) => handleRealUpload("ktp", e)} />
                  </label>
                )}
              </div>
            </div>

            {/* KTM (Students Only) */}
            {regType === "Mahasiswa" && (
              <div className="p-4 bg-slate-50 dark:bg-slate-855 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 hover:border-ipb-blue-500/50 transition-colors flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <FileCheck className="w-8 h-8 text-ipb-blue-500" />
                  <div>
                    <h4 className="text-xs font-extrabold text-slate-800 dark:text-white leading-none">Kartu Tanda Mahasiswa (KTM)</h4>
                    <p className="text-[10px] text-slate-400 mt-1">Khusus asesi jalur Mahasiswa aktif SV IPB.</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {uploadingKeys.ktm ? (
                    <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-550 rounded-lg text-[10px] font-bold">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-ipb-blue-600" />
                      <span>Mengunggah...</span>
                    </div>
                  ) : uploads.ktm ? (
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-ipb-blue-50 dark:bg-slate-800 text-ipb-blue-600 dark:text-ipb-blue-400 rounded-lg text-[10px] font-bold">
                      <span className="truncate max-w-[150px]">{uploads.ktm.name} ({uploads.ktm.size})</span>
                      <button onClick={() => handleRemoveUpload("ktm")} className="p-0.5 hover:bg-ipb-blue-100 dark:hover:bg-slate-700 rounded text-rose-650 cursor-pointer"><X className="w-3.5 h-3.5" /></button>
                    </div>
                  ) : (
                    <label className="px-4 py-2.5 bg-white dark:bg-slate-805 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-750 text-xs font-bold rounded-xl cursor-pointer flex items-center gap-1.5 shadow-sm min-h-[38px]">
                      <Upload className="w-4 h-4" /> Pilih File
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => handleRealUpload("ktm", e)} />
                    </label>
                  )}
                </div>
              </div>
            )}

            {/* Foto Formal */}
            <div className="p-4 bg-slate-50 dark:bg-slate-855 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 hover:border-ipb-blue-500/50 transition-colors flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <FileCheck className="w-8 h-8 text-ipb-blue-500" />
                <div>
                  <h4 className="text-xs font-extrabold text-slate-800 dark:text-white leading-none">Pas Foto Formal (Bg Merah)</h4>
                  <p className="text-[10px] text-slate-400 mt-1">Pas foto formal rapi latar belakang merah.</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {uploadingKeys.foto ? (
                  <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-550 rounded-lg text-[10px] font-bold">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-ipb-blue-600" />
                    <span>Mengunggah...</span>
                  </div>
                ) : uploads.foto ? (
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-ipb-blue-50 dark:bg-slate-800 text-ipb-blue-600 dark:text-ipb-blue-400 rounded-lg text-[10px] font-bold">
                    <span className="truncate max-w-[150px]">{uploads.foto.name} ({uploads.foto.size})</span>
                    <button onClick={() => handleRemoveUpload("foto")} className="p-0.5 hover:bg-ipb-blue-100 dark:hover:bg-slate-700 rounded text-rose-650 cursor-pointer"><X className="w-3.5 h-3.5" /></button>
                  </div>
                ) : (
                  <label className="px-4 py-2.5 bg-white dark:bg-slate-805 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-750 text-xs font-bold rounded-xl cursor-pointer flex items-center gap-1.5 shadow-sm min-h-[38px]">
                    <Upload className="w-4 h-4" /> Pilih File
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => handleRealUpload("foto", e)} />
                  </label>
                )}
              </div>
            </div>

            {/* Transkrip Nilai (Students Only) */}
            {regType === "Mahasiswa" && (
              <div className="p-4 bg-slate-50 dark:bg-slate-855 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 hover:border-ipb-blue-500/50 transition-colors flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <FileCheck className="w-8 h-8 text-ipb-blue-500" />
                  <div>
                    <h4 className="text-xs font-extrabold text-slate-800 dark:text-white leading-none">Transkrip Nilai Akademik Terbaru</h4>
                    <p className="text-[10px] text-slate-400 mt-1">Membuktikan kelulusan mata kuliah prasyarat.</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {uploadingKeys.transcript ? (
                    <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-550 rounded-lg text-[10px] font-bold">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-ipb-blue-600" />
                      <span>Mengunggah...</span>
                    </div>
                  ) : uploads.transcript ? (
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-ipb-blue-50 dark:bg-slate-800 text-ipb-blue-600 dark:text-ipb-blue-400 rounded-lg text-[10px] font-bold">
                      <span className="truncate max-w-[150px]">{uploads.transcript.name} ({uploads.transcript.size})</span>
                      <button onClick={() => handleRemoveUpload("transcript")} className="p-0.5 hover:bg-ipb-blue-100 dark:hover:bg-slate-700 rounded text-rose-650 cursor-pointer"><X className="w-3.5 h-3.5" /></button>
                    </div>
                  ) : (
                    <label className="px-4 py-2.5 bg-white dark:bg-slate-805 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-750 text-xs font-bold rounded-xl cursor-pointer flex items-center gap-1.5 shadow-sm min-h-[38px]">
                      <Upload className="w-4 h-4" /> Pilih File
                      <input type="file" accept="application/pdf" className="hidden" onChange={(e) => handleRealUpload("transcript", e)} />
                    </label>
                  )}
                </div>
              </div>
            )}

            {/* Ijazah (Public Only) */}
            {regType === "Umum" && (
              <>
                <div className="p-4 bg-slate-50 dark:bg-slate-855 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 hover:border-ipb-blue-500/50 transition-colors flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <FileCheck className="w-8 h-8 text-ipb-blue-500" />
                    <div>
                      <h4 className="text-xs font-extrabold text-slate-800 dark:text-white leading-none">Ijazah Pendidikan Terakhir</h4>
                      <p className="text-[10px] text-slate-400 mt-1">Ijazah SMA/D3/S1 sesuai prasyarat.</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {uploadingKeys.ijazah ? (
                      <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-550 rounded-lg text-[10px] font-bold">
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-ipb-blue-600" />
                        <span>Mengunggah...</span>
                      </div>
                    ) : uploads.ijazah ? (
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-ipb-blue-50 dark:bg-slate-800 text-ipb-blue-600 dark:text-ipb-blue-400 rounded-lg text-[10px] font-bold">
                        <span className="truncate max-w-[150px]">{uploads.ijazah.name} ({uploads.ijazah.size})</span>
                        <button onClick={() => handleRemoveUpload("ijazah")} className="p-0.5 hover:bg-ipb-blue-100 dark:hover:bg-slate-700 rounded text-rose-650 cursor-pointer"><X className="w-3.5 h-3.5" /></button>
                      </div>
                    ) : (
                      <label className="px-4 py-2.5 bg-white dark:bg-slate-805 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-750 text-xs font-bold rounded-xl cursor-pointer flex items-center gap-1.5 shadow-sm min-h-[38px]">
                        <Upload className="w-4 h-4" /> Pilih File
                        <input type="file" accept="application/pdf" className="hidden" onChange={(e) => handleRealUpload("ijazah", e)} />
                      </label>
                    )}
                  </div>
                </div>

                <div className="p-4 bg-slate-50 dark:bg-slate-855 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 hover:border-ipb-blue-500/50 transition-colors flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <FileCheck className="w-8 h-8 text-ipb-blue-500" />
                    <div>
                      <h4 className="text-xs font-extrabold text-slate-800 dark:text-white leading-none">Curriculum Vitae (CV) & Portfolio</h4>
                      <p className="text-[10px] text-slate-400 mt-1">Riwayat hidup ringkas dan portofolio keahlian.</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {uploadingKeys.cv ? (
                      <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-550 rounded-lg text-[10px] font-bold">
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-ipb-blue-600" />
                        <span>Mengunggah...</span>
                      </div>
                    ) : uploads.cv ? (
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-ipb-blue-50 dark:bg-slate-800 text-ipb-blue-600 dark:text-ipb-blue-400 rounded-lg text-[10px] font-bold">
                        <span className="truncate max-w-[150px]">{uploads.cv.name} ({uploads.cv.size})</span>
                        <button onClick={() => handleRemoveUpload("cv")} className="p-0.5 hover:bg-ipb-blue-100 dark:hover:bg-slate-700 rounded text-rose-650 cursor-pointer"><X className="w-3.5 h-3.5" /></button>
                      </div>
                    ) : (
                      <label className="px-4 py-2.5 bg-white dark:bg-slate-805 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-750 text-xs font-bold rounded-xl cursor-pointer flex items-center gap-1.5 shadow-sm min-h-[38px]">
                        <Upload className="w-4 h-4" /> Pilih File
                        <input type="file" accept="application/pdf" className="hidden" onChange={(e) => handleRealUpload("cv", e)} />
                      </label>
                    )}
                  </div>
                </div>
              </>
            )}

          </div>

          <div className="flex justify-between pt-4 border-t border-slate-55 dark:border-slate-800">
            <button
              onClick={() => setActiveStep(2)}
              className="px-5 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer min-h-[38px] justify-center"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali
            </button>
            <button
              onClick={executeSubmit}
              disabled={isSubmitting}
              className="px-6 py-3 bg-ipb-blue-600 hover:bg-ipb-blue-750 text-white text-xs font-extrabold rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center gap-1.5 transition-all duration-200 min-h-[38px] justify-center"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Mengirim...
                </>
              ) : (
                <>
                  <span>Kirim Form Pendaftaran</span>
                  <CheckCircle className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {activeStep === 4 && completedReg && (
        <div className="bg-white dark:bg-slate-900 border border-sv-green-500/20 p-8 rounded-3xl shadow-xl text-center space-y-6 animate-scale-up">
          <div className="w-16 h-16 bg-sv-green-100 dark:bg-sv-green-950/30 text-sv-green-600 dark:text-sv-green-400 rounded-full flex items-center justify-center mx-auto text-2xl font-black shadow-inner">
            <CheckCircle className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-black text-slate-950 dark:text-white">Pendaftaran Berhasil Terkirim!</h2>
            <p className="text-xs text-slate-550 dark:text-slate-400 max-w-md mx-auto">
              Terima kasih, berkas pendaftaran Anda telah terekam di sistem informasi LSP VOKASI IPB dengan status <span className="font-bold text-amber-500">Menunggu Verifikasi</span>.
            </p>
          </div>

          {/* Printable Receipt Block */}
          <div id="pendaftaran-receipt" className="border border-slate-100 dark:border-slate-800 rounded-2xl p-6 bg-slate-50/50 dark:bg-slate-950/30 text-left max-w-md mx-auto space-y-4">
            <div className="flex justify-between border-b border-slate-150 dark:border-slate-800 pb-3">
              <span className="text-xs font-bold text-slate-400">ID PENDAFTARAN</span>
              <span className="text-xs font-mono font-extrabold text-ipb-blue-600 dark:text-ipb-blue-400">{completedReg.id}</span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Nama Lengkap:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{completedReg.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Jalur Pendaftaran:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{completedReg.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Skema Sertifikasi:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200 truncate max-w-[220px]">{completedReg.skemaTitle}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Kontak WhatsApp:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{completedReg.phone}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-150 dark:border-slate-800 text-[10px] text-slate-405 text-center flex items-center justify-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> Verifikasi berkas membutuhkan waktu maksimal 3 hari kerja.
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={() => window.print()}
              className="px-5 py-2.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-250 dark:border-slate-700 text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm hover:bg-slate-50 cursor-pointer min-h-[38px]"
            >
              <Printer className="w-4 h-4" /> Cetak Bukti
            </button>
            <button
              onClick={onNavigateToHome}
              className="px-5 py-2.5 bg-ipb-blue-600 hover:bg-ipb-blue-750 text-white text-xs font-bold rounded-xl shadow-md cursor-pointer min-h-[38px]"
            >
              Kembali ke Beranda
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
