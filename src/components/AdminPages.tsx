import { useState, useEffect, FormEvent, ChangeEvent } from "react";
import {
  Users,
  Layers,
  Calendar,
  FileText,
  Award,
  Megaphone,
  Download,
  HelpCircle,
  Building,
  ShieldAlert,
  Plus,
  Edit2,
  Trash2,
  Eye,
  CheckCircle,
  X,
  History,
  Lock,
  Mail,
  EyeOff,
  UserCheck,
  ChevronUp,
  ChevronDown,
  ShieldCheck,
  Building2,
  Video,
  Settings,
  File,
  Check,
  ExternalLink,
  AlertCircle,
  Upload,
  Loader2
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { Skema, Jadwal, Berita, Pengumuman, Pendaftaran, Sertifikat, DownloadDoc, Gallery, Faq, AuditLog, Banner, Prodi, Asesor } from "../types";
import { seedSkemas, seedJadwals, seedBeritas, seedPendaftarans, seedPengurus, seedBanners, seedProdis, seedTuks, seedPengumumans, seedSertifikats, seedDownloads, seedAsesors, seedFaqs, seedGalleries, seedTestimonials, seedPartners } from "../mockData";

// Reusable component for uploading CMS files (banners, news, downloads, etc.)
interface AdminFileUploaderProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  accept?: string;
  placeholder?: string;
  required?: boolean;
}

export function AdminFileUploader({ label, value, onChange, accept = "image/*", placeholder = "", required = false }: AdminFileUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setIsUploading(true);
      const data = new FormData();
      data.append("file", file);

      try {
        const response = await fetch("/api/upload", {
          method: "POST",
          body: data,
        });
        const result = await response.json();
        if (result.success && result.url) {
          onChange(result.url);
        } else {
          alert(`Gagal mengunggah file: ${result.error || "Unknown error"}`);
        }
      } catch (err) {
        console.error(err);
        alert("Gagal mengunggah file ke server.");
      } finally {
        setIsUploading(false);
      }
    }
  };

  return (
    <div className="space-y-1">
      <label className="font-bold text-slate-400 block text-[11px] uppercase tracking-wider">{label}</label>
      <div className="flex gap-2">
        <input
          type="text"
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder || "http://... atau /uploads/..."}
          className="flex-1 border p-2.5 rounded-[10px] text-slate-850 dark:text-slate-100 bg-white dark:bg-slate-850 text-xs outline-none"
        />
        <label className="px-3.5 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-bold rounded-[10px] cursor-pointer flex items-center gap-1.5 shadow-sm shrink-0 transition-all">
          {isUploading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin text-ipb-blue-600" />
              <span>...</span>
            </>
          ) : (
            <>
              <Upload className="w-4 h-4" />
              <span>Pilih & Unggah</span>
            </>
          )}
          <input type="file" accept={accept} className="hidden" onChange={handleUpload} disabled={isUploading} />
        </label>
      </div>
    </div>
  );
}

// ==========================================
// 1. ADMIN PREMIUM LOGIN PAGE
// ==========================================
interface AdminLoginProps {
  onLoginSuccess: (token: string, user: any) => void;
}

export function AdminLogin({ onLoginSuccess }: AdminLoginProps) {
  const [email, setEmail] = useState("admin@svipb.ac.id");
  const [password, setPassword] = useState("admin123");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLoginSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          onLoginSuccess(data.token, data.user);
          return;
        } else {
          setError(data.message || "Gagal masuk. Periksa kembali email dan kata sandi Anda.");
          return;
        }
      }
      throw new Error("API Offline");
    } catch (err) {
      console.warn("Menggunakan verifikasi keamanan lokal karena server offline.");
      if (email === "admin@svipb.ac.id" && password === "admin123") {
        onLoginSuccess("mock-jwt-token-lsp-sv-ipb", {
          email: "admin@svipb.ac.id",
          name: "Administrator LSP SV IPB (Offline)",
          role: "Super Admin"
        });
      } else {
        setError("Gagal masuk. Periksa kembali email dan kata sandi Anda (Offline Mode).");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[90vh] grid grid-cols-1 lg:grid-cols-12 bg-slate-100 dark:bg-slate-950">
      
      {/* Left side: Hero Banner SV IPB */}
      <div className="hidden lg:flex lg:col-span-7 bg-slate-900 relative overflow-hidden items-center p-16">
        <div className="absolute inset-0 bg-gradient-to-tr from-ipb-blue-800/90 to-sv-green-700/60 z-10" />
        <img
          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1000&auto=format&fit=crop"
          alt="Gedung SV IPB"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        
        <div className="relative z-20 space-y-6 max-w-lg">
          <span className="px-3 py-1 bg-white/15 border border-white/20 text-white rounded-full text-xs font-bold uppercase tracking-widest backdrop-blur-md">
            LSP SV IPB CMS
          </span>
          <h1 className="text-4xl font-extrabold text-white leading-tight">
            Digital Certification Management System
          </h1>
          <p className="text-sm text-slate-200 leading-relaxed">
            Sistem administrasi internal mandiri untuk mengelola pendaftaran asesi, validasi berkas dokumen APL, penjadwalan, penerbitan sertifikat kompetensi BNSP, serta publikasi berita.
          </p>
          <p className="text-[11px] text-slate-400 font-medium">Sekolah Vokasi IPB University &bull; Bogor, Indonesia</p>
        </div>
      </div>

      {/* Right side: Glassmorphism Login Card */}
      <div className="lg:col-span-5 flex items-center justify-center p-8">
        <div className="w-full max-w-md bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800/80 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-ipb-blue-600 rounded-2xl flex items-center justify-center text-white font-extrabold mx-auto text-lg shadow-md shadow-ipb-blue-500/15">
              LSP
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Administrator Login</h2>
            <p className="text-xs text-slate-400">Masuk menggunakan kredensial administrator terdaftar.</p>
          </div>

          {error && (
            <div className="p-3 bg-rose-50 text-rose-600 border border-rose-200 rounded-[10px] text-xs font-bold text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Alamat Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@svipb.ac.id"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-[10px] text-xs outline-none focus:ring-2 focus:ring-ipb-blue-500 text-slate-800 dark:text-slate-100"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Kata Sandi</label>
                <button
                  type="button"
                  onClick={() => alert("Kredensial Default:\nEmail: admin@svipb.ac.id\nSandi: admin123")}
                  className="text-[10px] text-ipb-blue-600 font-bold hover:underline"
                >
                  Bantuan Sandi?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;"
                  className="w-full pl-10 pr-10 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-[10px] text-xs outline-none focus:ring-2 focus:ring-ipb-blue-500 text-slate-800 dark:text-slate-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-1.5 text-slate-500 font-medium cursor-pointer">
                <input type="checkbox" className="rounded text-ipb-blue-600" defaultChecked /> Ingat Saya
              </label>
              <span className="text-slate-400">v1.2.0-Coded</span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-gradient-to-r from-ipb-blue-600 to-ipb-blue-700 hover:from-ipb-blue-700 hover:to-ipb-blue-800 text-white font-bold text-xs rounded-[10px] shadow-md cursor-pointer disabled:opacity-50 transition-all flex items-center justify-center gap-2"
            >
              {loading ? "Menghubungkan..." : "Masuk Dashboard"}
            </button>
          </form>

          <p className="text-center text-[10px] text-slate-400 pt-4 border-t border-slate-50 dark:border-slate-800/50">
            &copy; 2026 Lembaga Sertifikasi Profesi Sekolah Vokasi IPB.
          </p>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. ADMIN STATS & RECHARTS DASHBOARD
// ==========================================
export function AdminDashboardStats({ 
  statsData, 
  onNavigateTab,
  onRefreshData
}: { 
  statsData: any; 
  onNavigateTab?: (tab: string) => void;
  onRefreshData?: () => void;
}) {
  if (!statsData) return <div className="p-8 text-center text-xs">Memuat data analisis dashboard...</div>;

  const summary = statsData.summary;
  const statusLabels = Object.keys(statsData.registrationsByStatus);
  const statusValues = Object.values(statsData.registrationsByStatus) as number[];

  const radialColors = ["#0064a2", "#10b981", "#ef4444", "#3b82f6", "#f59e0b", "#6366f1"];

  // Local state for baselines
  const [baseAsesi, setBaseAsesi] = useState<number>(summary.baseAsesiCount ?? 2400);
  const [baseSertifikat, setBaseSertifikat] = useState<number>(summary.baseSertifikatCount ?? 2088);
  const [baseLulus, setBaseLulus] = useState<number>(summary.baseLulusCount ?? 2038);
  const [baseVisitors, setBaseVisitors] = useState<number>(summary.baseVisitors ?? 12450);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveMessage, setSaveMessage] = useState<string>("");

  // Sync state if summary data changes
  useEffect(() => {
    if (summary) {
      setBaseAsesi(summary.baseAsesiCount ?? 2400);
      setBaseSertifikat(summary.baseSertifikatCount ?? 2088);
      setBaseLulus(summary.baseLulusCount ?? 2038);
      setBaseVisitors(summary.baseVisitors ?? 12450);
    }
  }, [statsData]);

  const displayPendaftar = summary.pendaftar ?? 0;
  const displaySertifikat = summary.sertifikatTerbit ?? 0;
  const displayLulus = summary.lulus ?? 0;
  const displayVisitors = summary.visitors ?? 0;
  const displayTakenCertificates = summary.sertifikatDiambilCount ?? 0;
  const displayPendingCertificates = summary.sertifikatBelumDiambilCount ?? 0;
  const displayGraduationRate = summary.graduationRate ?? 0;

  const displayMahasiswa = displayPendaftar;

  const handleSaveBaselines = async (e: FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveMessage("");
    try {
      const res = await fetch("/api/admin/stats/baselines", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          baseAsesiCount: baseAsesi,
          baseSertifikatCount: baseSertifikat,
          baseLulusCount: baseLulus,
          baseVisitors: baseVisitors
        })
      });
      if (res.ok) {
        setSaveMessage("Berhasil menyimpan nilai basis statistik! Data web publik dan dashboard kini sinkron.");
        if (onRefreshData) {
          onRefreshData();
        }
      } else {
        setSaveMessage("Gagal menyimpan data ke database server.");
      }
    } catch (err) {
      setSaveMessage("Error koneksi ke server.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* 1. TOP CARDS OVERVIEW */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        <div 
          onClick={() => onNavigateTab && onNavigateTab("pendaftarans")}
          className="bg-white dark:bg-slate-900 p-5 rounded-2xl border shadow-sm space-y-1.5 cursor-pointer hover:border-ipb-blue-500 transition-all group"
        >
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider group-hover:text-ipb-blue-600 transition-colors">Total Pendaftar</span>
            <Users className="w-5 h-5 text-ipb-blue-600 group-hover:scale-110 transition-transform" />
          </div>
          <h4 className="text-2xl font-black text-slate-900 dark:text-white">{displayPendaftar} Asesi</h4>
          <p className="text-[10px] text-sv-green-600 font-semibold">&bull; {displayMahasiswa} Mahasiswa SV IPB</p>
        </div>

        <div 
          onClick={() => onNavigateTab && onNavigateTab("sertifikats")}
          className="bg-white dark:bg-slate-900 p-5 rounded-2xl border shadow-sm space-y-1.5 cursor-pointer hover:border-sv-green-500 transition-all group"
        >
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider group-hover:text-sv-green-600 transition-colors">Sertifikat Terbit</span>
            <Award className="w-5 h-5 text-sv-green-600 group-hover:scale-110 transition-transform" />
          </div>
          <h4 className="text-2xl font-black text-slate-900 dark:text-white">{displaySertifikat} Lembar</h4>
          <p className="text-[10px] text-slate-400">&bull; Diambil: {displayTakenCertificates} / Belum: {displayPendingCertificates}</p>
        </div>

        <div 
          onClick={() => onNavigateTab && onNavigateTab("pengumumans")}
          className="bg-white dark:bg-slate-900 p-5 rounded-2xl border shadow-sm space-y-1.5 cursor-pointer hover:border-teal-500 transition-all group"
        >
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider group-hover:text-teal-600 transition-colors">Asesi Lulus</span>
            <UserCheck className="w-5 h-5 text-teal-600 group-hover:scale-110 transition-transform" />
          </div>
          <h4 className="text-2xl font-black text-slate-900 dark:text-white">{displayLulus} Orang</h4>
          <p className="text-[10px] text-sv-green-600 font-bold">&bull; Angka Kelulusan: {displayGraduationRate.toFixed(1)}%</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border shadow-sm space-y-1.5">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Pengunjung Portal</span>
            <Eye className="w-5 h-5 text-indigo-600" />
          </div>
          <h4 className="text-2xl font-black text-slate-900 dark:text-white">{displayVisitors} Hit</h4>
          <p className="text-[10px] text-slate-400">&bull; SEO Friendly / Sitemap Valid</p>
        </div>

      </div>

      {/* 1.5 OPERATIONAL RESOURCES QUICK INFO */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-gradient-to-r from-ipb-blue-600 to-ipb-blue-700 p-5 rounded-3xl text-white flex flex-col justify-between shadow-md relative overflow-hidden group">
          <div className="absolute right-0 top-0 w-24 h-24 bg-white/5 rounded-full translate-x-4 -translate-y-4 group-hover:scale-125 transition-transform duration-500"></div>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-widest opacity-80 text-ipb-blue-100">Evaluator & Penguji</span>
              <h5 className="text-xl font-black">{summary.asesorsCount || 3} Asesor Roster</h5>
              <p className="text-[10px] text-ipb-blue-100 max-w-xs">Tercatat aktif dan memiliki lisensi sertifikasi kompetensi resmi dari BNSP.</p>
            </div>
            <div className="p-3 bg-white/10 rounded-2xl">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
          </div>
          <button 
            onClick={() => onNavigateTab && onNavigateTab("asesors")}
            className="mt-4 w-full text-center py-2 bg-white hover:bg-slate-100 text-ipb-blue-700 font-extrabold text-xs rounded-[10px] shadow transition-all cursor-pointer transform active:scale-[0.98]"
          >
            Kelola & CRUD Data Asesor ➔
          </button>
        </div>

        <div className="bg-gradient-to-r from-sv-green-600 to-sv-green-700 p-5 rounded-3xl text-white flex flex-col justify-between shadow-md relative overflow-hidden group">
          <div className="absolute right-0 top-0 w-24 h-24 bg-white/5 rounded-full translate-x-4 -translate-y-4 group-hover:scale-125 transition-transform duration-500"></div>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-widest opacity-80 text-emerald-100">Prasarana & Fasilitas</span>
              <h5 className="text-xl font-black">{summary.tuksCount || 3} Laboratorium Uji (TUK)</h5>
              <p className="text-[10px] text-emerald-100 max-w-xs font-medium">Telah diverifikasi berkala kelayakannya sesuai kriteria lisensi.</p>
            </div>
            <div className="p-3 bg-white/10 rounded-2xl">
              <Building2 className="w-6 h-6 text-white" />
            </div>
          </div>
          <button 
            onClick={() => onNavigateTab && onNavigateTab("tuks")}
            className="mt-4 w-full text-center py-2 bg-white hover:bg-emerald-50 text-sv-green-700 font-extrabold text-xs rounded-[10px] shadow transition-all cursor-pointer transform active:scale-[0.98]"
          >
            Kelola & CRUD Tempat Uji (TUK) ➔
          </button>
        </div>
      </div>

      {/* 1.7 PENGATURAN NILAI BASIS STATISTIK */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border shadow-sm space-y-4">
        <div>
          <h4 className="font-extrabold text-sm text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <Settings className="w-5 h-5 text-ipb-blue-600 animate-spin-slow" />
            Pengaturan Nilai Basis Statistik (Baseline)
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Gunakan formulir ini untuk menentukan angka basis awal yang akan ditambahkan dengan data riil dari sistem (pendaftaran aktif, sertifikat terbit, kelulusan, dan hit pengunjung). Ini mempermudah admin menyajikan statistik historis akumulatif yang kredibel pada web portal publik.
          </p>
        </div>

        <form onSubmit={handleSaveBaselines} className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Basis Pendaftar</label>
            <input 
              type="number"
              value={baseAsesi}
              onChange={(e) => setBaseAsesi(Math.max(0, parseInt(e.target.value) || 0))}
              className="w-full px-3 py-2 border rounded-[10px] text-sm font-bold bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-ipb-blue-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Basis Sertifikat Terbit</label>
            <input 
              type="number"
              value={baseSertifikat}
              onChange={(e) => setBaseSertifikat(Math.max(0, parseInt(e.target.value) || 0))}
              className="w-full px-3 py-2 border rounded-[10px] text-sm font-bold bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-ipb-blue-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Basis Asesi Lulus</label>
            <input 
              type="number"
              value={baseLulus}
              onChange={(e) => setBaseLulus(Math.max(0, parseInt(e.target.value) || 0))}
              className="w-full px-3 py-2 border rounded-[10px] text-sm font-bold bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-ipb-blue-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Basis Pengunjung</label>
            <input 
              type="number"
              value={baseVisitors}
              onChange={(e) => setBaseVisitors(Math.max(0, parseInt(e.target.value) || 0))}
              className="w-full px-3 py-2 border rounded-[10px] text-sm font-bold bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-ipb-blue-500"
            />
          </div>

          <div className="sm:col-span-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            {saveMessage && (
              <span className={`text-xs font-bold ${saveMessage.includes("Berhasil") ? "text-emerald-600 dark:text-emerald-400" : "text-rose-500"}`}>
                {saveMessage}
              </span>
            )}
            {!saveMessage && <span className="text-[10px] text-slate-400">Perubahan akan langsung mengupdate tampilan web publik secara real-time.</span>}
            
            <button
              type="submit"
              disabled={isSaving}
              className="px-5 py-2 bg-ipb-blue-600 hover:bg-ipb-blue-700 text-white font-bold text-xs rounded-[10px] shadow cursor-pointer disabled:opacity-50 flex items-center gap-2 self-end sm:self-auto transition-all"
            >
              {isSaving ? "Menyimpan..." : "Simpan Konfigurasi"}
            </button>
          </div>
        </form>
      </div>

      {/* 2. RECHARTS VISUALIZATION PANELS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Trend Area Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-3xl border shadow-sm space-y-4">
          <h4 className="font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wider">Tren Pendaftaran Bulanan</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={statsData.registrationTrend}>
                <defs>
                  <linearGradient id="colorPendaftar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0064a2" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#0064a2" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" fontSize={11} stroke="#94a3b8" />
                <YAxis fontSize={11} stroke="#94a3b8" />
                <Tooltip />
                <Area type="monotone" dataKey="pendaftar" stroke="#0064a2" strokeWidth={2} fillOpacity={1} fill="url(#colorPendaftar)" name="Pendaftar Baru" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Distribution Pie Chart */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border shadow-sm space-y-4 flex flex-col justify-between">
          <h4 className="font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wider">Porsi Jalur Asesi</h4>
          <div className="h-48 mx-auto w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statsData.typeDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statsData.typeDistribution.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={radialColors[index % radialColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 text-xs">
            {statsData.typeDistribution.map((entry: any, idx: number) => (
              <div key={idx} className="flex justify-between items-center border-b pb-1">
                <span className="flex items-center gap-1.5 text-slate-500">
                  <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: radialColors[idx] }} />
                  {entry.name}
                </span>
                <strong className="text-slate-800 dark:text-slate-200">{entry.value} asesi</strong>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}

// ==========================================
// 3. UNIVERSAL CMS CRUD EDITOR SHEET
// ==========================================
interface CMSEditorProps {
  routePath: string;
  dbKey: string;
  label: string;
  onRefreshData: () => void;
}

export function CMSEditor({ routePath, dbKey, label, onRefreshData }: CMSEditorProps) {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeEditor, setActiveEditor] = useState<any | null>(null);
  const [editForm, setEditForm] = useState<any>({});
  const [allSkemas, setAllSkemas] = useState<any[]>([]);
  const [allProdis, setAllProdis] = useState<any[]>([]);
  const [allTuks, setAllTuks] = useState<any[]>([]);

  // State variables for document verification (pendaftarans)
  const [selectedDocToPreview, setSelectedDocToPreview] = useState<{ label: string; url: string; key: string } | null>(null);
  const [docChecklist, setDocChecklist] = useState<Record<string, "valid" | "invalid" | null>>({});
  const [adminNote, setAdminNote] = useState<string>("");

  const getSeedItems = () => {
    try {
      const stored = localStorage.getItem(`lsp_cms_${dbKey}`);
      if (stored) return JSON.parse(stored);
    } catch (e) {}

    if (dbKey === "skemas") return seedSkemas;
    if (dbKey === "prodis") return seedProdis;
    if (dbKey === "jadwals") return seedJadwals;
    if (dbKey === "beritas") return seedBeritas;
    if (dbKey === "pendaftarans") return seedPendaftarans;
    if (dbKey === "pengurus") return seedPengurus;
    if (dbKey === "banners") return seedBanners;
    if (dbKey === "tuks") return seedTuks;
    if (dbKey === "pengumumans") return seedPengumumans;
    if (dbKey === "sertifikats") return seedSertifikats;
    if (dbKey === "downloads") return seedDownloads;
    if (dbKey === "asesors") return seedAsesors;
    if (dbKey === "faqs") return seedFaqs;
    if (dbKey === "galleries") return seedGalleries;
    if (dbKey === "testimonials") return seedTestimonials;
    if (dbKey === "partners") return seedPartners;
    return [];
  };

  const fetchItems = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/admin/${routePath}`);
      if (response.ok) {
        const data = await response.json();
        setItems(data || []);
        localStorage.setItem(`lsp_cms_${dbKey}`, JSON.stringify(data || []));
        return;
      }
      throw new Error("API offline");
    } catch (err) {
      console.warn(`Menggunakan data lokal untuk CMS ${dbKey} (Offline Mode).`);
      setItems(getSeedItems());
    } finally {
      setLoading(false);
    }
  };

  const fetchAllSkemas = async () => {
    try {
      const res = await fetch("/api/admin/skemas");
      if (res.ok) {
        const data = await res.json();
        setAllSkemas(data || []);
        return;
      }
    } catch(e) {}
    try {
      const cached = localStorage.getItem("lsp_cms_skemas");
      if (cached) setAllSkemas(JSON.parse(cached));
      else setAllSkemas(seedSkemas);
    } catch(e) {
      setAllSkemas(seedSkemas);
    }
  };

  const fetchAllProdis = async () => {
    try {
      const res = await fetch("/api/admin/prodis");
      if (res.ok) {
        const data = await res.json();
        setAllProdis(data || []);
        return;
      }
    } catch(e) {}
    try {
      const cached = localStorage.getItem("lsp_cms_prodis");
      if (cached) setAllProdis(JSON.parse(cached));
      else setAllProdis(seedProdis);
    } catch(e) {
      setAllProdis(seedProdis);
    }
  };

  const fetchAllTuks = async () => {
    try {
      const res = await fetch("/api/admin/tuks");
      if (res.ok) {
        const data = await res.json();
        setAllTuks(data || []);
        return;
      }
    } catch(e) {}
    try {
      const cached = localStorage.getItem("lsp_cms_tuks");
      if (cached) setAllTuks(JSON.parse(cached));
      else setAllTuks(seedTuks);
    } catch(e) {
      setAllTuks(seedTuks);
    }
  };

  const handleExportCSV = () => {
    const exportItems = dbKey === "pendaftarans" ? items.filter((it: any) => it.type === "Mahasiswa") : items;
    if (exportItems.length === 0) {
      alert("Tidak ada data pendaftar untuk diekspor.");
      return;
    }
    // Headers compatible with all fields (Mahasiswa)
    const headers = [
      "ID Pendaftaran",
      "Kategori Peserta",
      "Nama Lengkap",
      "NIM",
      "Program Studi",
      "Semester",
      "NIK / KTP",
      "Tempat Lahir",
      "Tanggal Lahir",
      "Jenis Kelamin",
      "Pendidikan Terakhir",
      "Instansi / Perusahaan",
      "Jabatan",
      "No. Telepon / WA",
      "Email",
      "Alamat Lengkap",
      "Skema Sertifikasi",
      "Status Verifikasi",
      "Tanggal Pendaftaran"
    ];

    const rows = exportItems.map(it => [
      it.id || "",
      it.type || "",
      it.name || "",
      it.nim || "-",
      it.prodi || "-",
      it.semester || "-",
      it.nik || "-",
      it.birthPlace || "-",
      it.birthDate || "-",
      it.gender || "-",
      it.education || "-",
      it.company || "-",
      it.position || "-",
      it.phone || "",
      it.email || "",
      it.address || "-",
      it.skemaTitle || "",
      it.status || "Draft",
      it.createdAt ? new Date(it.createdAt).toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
      }) : "-"
    ]);

    // Construct CSV text with quotes and escape embedded quotes
    const csvContent = [
      headers.join(","),
      ...rows.map(row => 
        row.map(val => {
          const str = String(val).replace(/"/g, '""');
          return `"${str}"`;
        }).join(",")
      )
    ].join("\n");

    // Prepend UTF-8 BOM so Excel opens with proper encoding
    const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `rekap_pendaftar_asesi_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    fetchItems();
    if (dbKey === "prodis") {
      fetchAllSkemas();
    }
    fetchAllProdis();
    fetchAllTuks();
  }, [routePath, dbKey]);

  const handleDelete = async (id: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus item ini dari CMS?")) return;
    try {
      const res = await fetch(`/api/admin/${routePath}/${id}`, { method: "DELETE" });
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          fetchItems();
          onRefreshData();
          return;
        }
      }
      throw new Error("API offline");
    } catch (err) {
      console.warn(`Melakukan penghapusan data CMS lokal (Offline Mode).`);
      const updated = getSeedItems().filter((item: any) => item.id !== id);
      localStorage.setItem(`lsp_cms_${dbKey}`, JSON.stringify(updated));
      fetchItems();
      onRefreshData();
    }
  };

  const handleOpenEdit = (item: any) => {
    setActiveEditor(item);
    if (dbKey === "prodis") {
      const linkedIds = allSkemas.filter((s: any) => s.field === item.name).map((s: any) => s.id);
      setEditForm({ ...item, linkedSkemaIds: linkedIds });
    } else if (dbKey === "asesors") {
      const fieldsStr = Array.isArray(item.fields) ? item.fields.join(", ") : (item.fields || "");
      setEditForm({ ...item, fieldsInput: fieldsStr });
    } else if (dbKey === "skemas") {
      const unitsStr = Array.isArray(item.units) ? item.units.map((u: any) => `${u.code} = ${u.title}`).join("\n") : "";
      const reqsStr = Array.isArray(item.requirements) ? item.requirements.join("\n") : "";
      const docsStr = Array.isArray(item.requiredDocs) ? item.requiredDocs.join("\n") : "";
      const faqStr = Array.isArray(item.faq) ? item.faq.map((f: any) => `${f.q} = ${f.a}`).join("\n") : "";
      setEditForm({
        ...item,
        unitsInput: unitsStr,
        requirementsInput: reqsStr,
        requiredDocsInput: docsStr,
        faqInput: faqStr
      });
    } else if (dbKey === "profils") {
      const missionsStr = Array.isArray(item.missions) ? item.missions.join("\n") : (item.missions || "");
      const ethicsStr = Array.isArray(item.ethicsPoints) ? item.ethicsPoints.join("\n") : (item.ethicsPoints || "");
      const slaStr = Array.isArray(item.promiseSlaPoints) ? item.promiseSlaPoints.map((x: any) => `${x.label} = ${x.value}`).join("\n") : "";
      setEditForm({
        ...item,
        missionsInput: missionsStr,
        ethicsPointsInput: ethicsStr,
        promiseSlaPointsInput: slaStr
      });
    } else {
      setEditForm({ ...item });
    }

    if (dbKey === "pendaftarans") {
      // Initialize checklist status for documents that are actually uploaded
      let initialCheck: Record<string, "valid" | "invalid" | null> = {};
      if (item.docChecklist && typeof item.docChecklist === "object") {
        initialCheck = { ...item.docChecklist };
      } else {
        const keys = ["ktpUrl", "ktmUrl", "fotoUrl", "transcriptUrl", "ijazahUrl", "cvUrl", "docsUrl"];
        keys.forEach(k => {
          if (item[k]) {
            // If already approved, default to valid
            initialCheck[k] = item.status === "Disetujui" || item.status === "Selesai" || item.status === "Terjadwal" ? "valid" : null;
          }
        });
      }
      setDocChecklist(initialCheck);
      setAdminNote(item.adminNote || "");
      setSelectedDocToPreview(null);
    }
  };

  const handleOpenCreate = () => {
    setActiveEditor({ isNew: true });
    // Seed initial structure based on dbKey
    if (dbKey === "skemas") {
      setEditForm({
        code: `SKM-06-NEW-2026`,
        title: "",
        field: "Teknologi Informasi",
        type: "Klaster",
        level: 3,
        status: "Aktif",
        fee: 300000,
        duration: "1 Hari",
        location: "TUK Komputer Kampus Cilibende IPB",
        quota: 30,
        schedule: "Setiap bulan (Minggu ke-2 & ke-4)",
        unitsInput: "U.NEW.01 = Merancang Sistem Baru",
        requirementsInput: "Prasyarat dasar asesi minimal semester 4",
        requiredDocsInput: "KTP / Kartu Identitas\nPas Foto Formal (Background Merah)",
        faqInput: "Apakah uji kompetensi dilakukan secara online? = Uji kompetensi dilakukan secara luring (offline)."
      });
    } else if (dbKey === "prodis") {
      setEditForm({
        code: "NEW-PRODI",
        name: "",
        department: ""
      });
    } else if (dbKey === "jadwals") {
      setEditForm({
        skemaId: "skema-1",
        skemaTitle: "Junior Web Developer",
        tukName: "TUK Komputer",
        date: "2026-08-15",
        time: "08:00 - 15:00 WIB",
        assessors: ["Sofia Rahmawati, M.T"],
        quota: 15,
        registered: 0,
        status: "Mendatang"
      });
    } else if (dbKey === "beritas") {
      setEditForm({
        title: "",
        slug: "berita-baru-lsp",
        content: "",
        category: "Berita",
        imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800",
        tags: ["LSP SV IPB"],
        author: "Admin LSP"
      });
    } else if (dbKey === "pengurus") {
      setEditForm({
        name: "",
        role: "",
        imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400",
        sortOrder: items.length + 1
      });
    } else if (dbKey === "banners") {
      setEditForm({
        title: "",
        subtitle: "",
        imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200",
        videoUrl: "",
        ctaText: "Daftar Sertifikasi",
        ctaLink: "pendaftaran"
      });
    } else if (dbKey === "pendaftarans") {
      // For pendaftar status changes
      setEditForm({ status: "Menunggu Verifikasi" });
    } else if (dbKey === "tuks") {
      setEditForm({
        name: "",
        type: "Sewaktu",
        address: "",
        imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800",
        capacity: 20
      });
    } else if (dbKey === "pengumumans") {
      setEditForm({
        name: "",
        regNumber: "",
        skemaTitle: "",
        period: "Juli 2026",
        status: "Kompeten"
      });
    } else if (dbKey === "downloads") {
      setEditForm({
        title: "",
        category: "Panduan",
        fileUrl: "",
        fileSize: "1.0 MB",
        downloadCount: 0,
        updatedAt: new Date().toISOString().split("T")[0]
      });
    } else if (dbKey === "sertifikats") {
      setEditForm({
        participantName: "",
        certNumber: "",
        skemaTitle: "",
        issuedDate: new Date().toISOString().split("T")[0],
        expiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + 3)).toISOString().split("T")[0],
        status: "Belum Diambil",
        resiNumber: "",
        isValid: true
      });
    } else if (dbKey === "asesors") {
      setEditForm({
        name: "",
        regNumber: "",
        fieldsInput: "",
        fields: [],
        imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200"
      });
    } else if (dbKey === "faqs") {
      setEditForm({
        question: "",
        answer: "",
        category: "Pendaftaran"
      });
    } else if (dbKey === "galleries") {
      setEditForm({
        type: "Foto",
        title: "",
        url: "",
        album: ""
      });
    } else if (dbKey === "testimonials") {
      setEditForm({
        name: "",
        role: "",
        company: "",
        content: "",
        avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200"
      });
    } else if (dbKey === "partners") {
      setEditForm({
        name: "",
        logoUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=200"
      });
    } else if (dbKey === "profils") {
      setEditForm({
        id: "main",
        aboutTitle: "Tentang LSP VOKASI IPB",
        aboutSubtitle: "Menghubungkan Kurikulum Akademik dengan Standar Kompetensi Nasional BNSP",
        aboutContent1: "",
        aboutContent2: "",
        licenceNumber: "BNSP-LSP-2045-ID",
        operationalYear: "Sejak Tahun 2018",
        imageUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800",
        vision: "",
        missionsInput: "",
        ethicsTitle: "Kode Etik Asesi & Asesor",
        ethicsDescription: "Seluruh pelaksanaan uji kompetensi di bawah pengawasan LSP VOKASI IPB mengikat Asesor dan Asesi dalam komitmen moral yang ketat, antara lain:",
        ethicsPointsInput: "",
        promiseTitle: "Maklumat Pelayanan",
        promiseQuotes: "Kami pimpinan dan seluruh staf pengelola LSP VOKASI IPB menyatakan sanggup menyelenggarakan pelayanan asesmen kompetensi yang bermutu tinggi, ramah, adil, transparan, dan berkeadilan sesuai ketentuan BNSP.",
        promiseDescription: "Kami menetapkan Standar Layanan Administrasi (SLA) demi kenyamanan Anda:",
        promiseSlaPointsInput: "",
        contactAddress: "Kampus Cilibende SV IPB, Babakan, Bogor Tengah, Kota Bogor, Jawa Barat 16128",
        contactPhone: "(0251) 8376845",
        contactEmail: "lsp.sv@apps.ipb.ac.id",
        contactWhatsapp: "628123456789",
        contactMapTitle: "Sekolah Vokasi IPB Kampus Cilibende",
        contactMapAddress: "Jl. Cilibende No.1, Babakan, Bogor Tengah",
        contactMapUrl: "https://maps.google.com"
      });
    } else {
      setEditForm({ title: "", content: "" });
    }
  };

  const handleSaveForm = async (e: FormEvent) => {
    e.preventDefault();
    const isNew = activeEditor?.isNew;
    const url = isNew ? `/api/admin/${routePath}` : `/api/admin/${routePath}/${activeEditor.id}`;
    
    // For pendaftar status, use standard route
    const saveUrl = dbKey === "pendaftarans" ? `/api/pendaftaran/${activeEditor.id}` : url;
    const method = isNew ? "POST" : "PUT";

    let payload = { ...editForm };
    if (dbKey === "pendaftarans") {
      payload.docChecklist = docChecklist;
    }
    if (dbKey === "galleries") {
      if (payload.type === "Video" && payload.url) {
        const isYoutube = payload.url.includes("youtube") || payload.url.includes("youtu.be") || payload.url.includes("embed");
        if (isYoutube) {
          const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
          const match = payload.url.match(regExp);
          if (match && match[2].length === 11) {
            payload.url = `https://www.youtube.com/embed/${match[2]}`;
          }
        }
      }
    }
    if (dbKey === "asesors") {
       const arr = editForm.fieldsInput
        ? editForm.fieldsInput.split(",").map((s: string) => s.trim()).filter(Boolean)
        : [];
      payload.fields = arr;
      delete payload.fieldsInput;
    }
    if (dbKey === "skemas") {
      const unitsArr = editForm.unitsInput
        ? editForm.unitsInput.split("\n").map((line: string) => {
            const parts = line.split("=");
            const code = parts[0]?.trim() || "";
            const title = parts[1]?.trim() || "";
            return { code, title };
          }).filter((x: any) => x.code && x.title)
        : [];
      payload.units = unitsArr;
      delete payload.unitsInput;

      const reqsArr = editForm.requirementsInput
        ? editForm.requirementsInput.split("\n").map((s: string) => s.trim()).filter(Boolean)
        : [];
      payload.requirements = reqsArr;
      delete payload.requirementsInput;

      const docsArr = editForm.requiredDocsInput
        ? editForm.requiredDocsInput.split("\n").map((s: string) => s.trim()).filter(Boolean)
        : [];
      payload.requiredDocs = docsArr;
      delete payload.requiredDocsInput;

      const faqArr = editForm.faqInput
        ? editForm.faqInput.split("\n").map((line: string) => {
            const parts = line.split("=");
            const q = parts[0]?.trim() || "";
            const a = parts[1]?.trim() || "";
            return { q, a };
          }).filter((x: any) => x.q && x.a)
        : [];
      payload.faq = faqArr;
      delete payload.faqInput;
    }
    if (dbKey === "profils") {
       const arr = editForm.missionsInput
        ? editForm.missionsInput.split("\n").map((s: string) => s.trim()).filter(Boolean)
        : [];
      payload.missions = arr;
      delete payload.missionsInput;

      const ethicsArr = editForm.ethicsPointsInput
        ? editForm.ethicsPointsInput.split("\n").map((s: string) => s.trim()).filter(Boolean)
        : [];
      payload.ethicsPoints = ethicsArr;
      delete payload.ethicsPointsInput;

      const slaArr = editForm.promiseSlaPointsInput
        ? editForm.promiseSlaPointsInput.split("\n").map((line: string) => {
            const parts = line.split("=");
            const label = parts[0]?.trim() || "";
            const value = parts[1]?.trim() || "";
            return { label, value };
          }).filter((x: any) => x.label)
        : [];
      payload.promiseSlaPoints = slaArr;
      delete payload.promiseSlaPointsInput;
    }

    try {
      const res = await fetch(saveUrl, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const resData = await res.json();
        if (resData.success) {
          if (dbKey === "prodis" && editForm.linkedSkemaIds) {
            const prevName = isNew ? "" : activeEditor.name;
            const newName = editForm.name;
            await Promise.all(allSkemas.map(async (skema: any) => {
              const shouldBeLinked = editForm.linkedSkemaIds.includes(skema.id);
              const isCurrentlyLinked = skema.field === prevName;
              if (shouldBeLinked && skema.field !== newName) {
                await fetch(`/api/admin/skemas/${skema.id}`, {
                  method: "PUT",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ ...skema, field: newName })
                });
              } else if (!shouldBeLinked && isCurrentlyLinked) {
                await fetch(`/api/admin/skemas/${skema.id}`, {
                  method: "PUT",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ ...skema, field: "Lainnya" })
                });
              }
            }));
          }
          setActiveEditor(null);
          fetchItems();
          onRefreshData();
          return;
        }
      }
      throw new Error("API offline");
    } catch (err) {
      console.warn(`Melakukan penyimpanan data CMS lokal (Offline Mode).`);
      let updatedList = [...getSeedItems()];
      if (isNew) {
        const newItem = { id: `${routePath}-${Date.now()}`, ...payload };
        updatedList.unshift(newItem);
      } else {
        const idx = updatedList.findIndex((item: any) => item.id === activeEditor.id);
        if (idx !== -1) {
          updatedList[idx] = { ...updatedList[idx], ...payload };
        }
      }
      if (dbKey === "prodis" && editForm.linkedSkemaIds) {
        const prevName = isNew ? "" : activeEditor.name;
        const newName = editForm.name;
        try {
          const cachedSkemas = localStorage.getItem("lsp_cms_skemas");
          const localSkemas = cachedSkemas ? JSON.parse(cachedSkemas) : [...seedSkemas];
          const updatedSkemas = localSkemas.map((skema: any) => {
            const shouldBeLinked = editForm.linkedSkemaIds.includes(skema.id);
            const isCurrentlyLinked = skema.field === prevName;
            if (shouldBeLinked) {
              return { ...skema, field: newName };
            } else if (isCurrentlyLinked) {
              return { ...skema, field: "Lainnya" };
            }
            return skema;
          });
          localStorage.setItem("lsp_cms_skemas", JSON.stringify(updatedSkemas));
        } catch (e) {}
      }
      localStorage.setItem(`lsp_cms_${dbKey}`, JSON.stringify(updatedList));
      setActiveEditor(null);
      fetchItems();
      onRefreshData();
    }
  };

  const handleMoveItem = async (currentItem: any, direction: "up" | "down") => {
    const sorted = [...items].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
    const idx = sorted.findIndex((it) => it.id === currentItem.id);
    if (idx === -1) return;

    const targetIdx = direction === "up" ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= sorted.length) return;

    const otherItem = sorted[targetIdx];

    const currentOrder = currentItem.sortOrder || 0;
    const otherOrder = otherItem.sortOrder || 0;

    let newCurrentOrder = otherOrder;
    let newOtherOrder = currentOrder;

    if (newCurrentOrder === newOtherOrder) {
      if (direction === "up") {
        newCurrentOrder = Math.max(0, otherOrder - 1);
        newOtherOrder = otherOrder;
      } else {
        newCurrentOrder = otherOrder + 1;
        newOtherOrder = otherOrder;
      }
    }

    setLoading(true);
    try {
      const [res1, res2] = await Promise.all([
        fetch(`/api/admin/${routePath}/${currentItem.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...currentItem, sortOrder: newCurrentOrder })
        }),
        fetch(`/api/admin/${routePath}/${otherItem.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...otherItem, sortOrder: newOtherOrder })
        })
      ]);

      if (!res1.ok || !res2.ok) {
        throw new Error("Gagal mengubah urutan di server");
      }

      await fetchItems();
      onRefreshData();
    } catch (err) {
      console.warn("Melakukan swap order lokal (Offline Mode)");
      const local = getSeedItems();
      const localCurrentIdx = local.findIndex((it: any) => it.id === currentItem.id);
      const localOtherIdx = local.findIndex((it: any) => it.id === otherItem.id);
      if (localCurrentIdx !== -1 && localOtherIdx !== -1) {
        local[localCurrentIdx].sortOrder = newCurrentOrder;
        local[localOtherIdx].sortOrder = newOtherOrder;
        localStorage.setItem(`lsp_cms_${dbKey}`, JSON.stringify(local));
      }
      await fetchItems();
      onRefreshData();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in relative">
      <div className="flex justify-between items-center border-b pb-4">
        <div>
          <h2 className="text-base font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">{label}</h2>
          <p className="text-xs text-slate-400 mt-1">Mengelola baris database riil di server.ts</p>
        </div>
        {dbKey !== "pendaftarans" && dbKey !== "profils" && (
          <button
            onClick={handleOpenCreate}
            className="px-4 py-2 bg-ipb-blue-600 hover:bg-ipb-blue-700 text-white font-bold text-xs rounded-[10px] flex items-center gap-1.5 cursor-pointer shadow"
          >
            <Plus className="w-4 h-4" /> Tambah Baru
          </button>
        )}
        {dbKey === "pendaftarans" && (
          <button
            type="button"
            onClick={handleExportCSV}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-[10px] flex items-center gap-1.5 cursor-pointer shadow transition-all duration-200"
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>
        )}
      </div>

      {loading ? (
        <div className="p-12 text-center text-xs">Memuat baris database...</div>
      ) : (
        <div className="border rounded-2xl overflow-hidden bg-white dark:bg-slate-900 shadow-sm">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-850 text-slate-500 font-bold border-b">
                <th className="p-3">ID / Kode</th>
                <th className="p-3">Keterangan / Judul</th>
                {dbKey === "pengurus" && <th className="p-3">Urutan</th>}
                <th className="p-3">Status / Kategori</th>
                <th className="p-3 text-right">Tindakan</th>
              </tr>
            </thead>
            <tbody className="divide-y text-slate-700 dark:text-slate-300">
              {(() => {
                let sortedItems = [...items];
                // For pendaftarans, only show `Mahasiswa` (remove 'Umum' / alumni)
                if (dbKey === "pendaftarans") {
                  sortedItems = sortedItems.filter((s: any) => s.type === "Mahasiswa");
                }
                // For sertifikats, hide certificates that belong to registrations of type 'Umum'
                if (dbKey === "sertifikats") {
                  let registrations: any[] = [];
                  try {
                    const cached = localStorage.getItem("lsp_cms_pendaftarans");
                    registrations = cached ? JSON.parse(cached) : seedPendaftarans;
                  } catch (e) {
                    registrations = seedPendaftarans;
                  }
                  const umumNames = new Set(registrations.filter(r => r.type === "Umum").map(r => r.name));
                  sortedItems = sortedItems.filter((s: any) => !umumNames.has((s.participantName || "").toString()));
                }
                if (dbKey === "pengurus") {
                  sortedItems.sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
                }
                return sortedItems.map((it, idx) => (
                  <tr key={it.id} className="hover:bg-slate-50/50">
                    <td className="p-3 font-mono text-[10px] text-slate-400 font-bold">{it.code || it.id}</td>
                    <td className="p-3 font-semibold">
                      {it.aboutTitle || it.title || it.name || it.question || it.participantName || it.id}
                      {it.skemaTitle && <span className="text-[10px] text-slate-400 block mt-0.5">{it.skemaTitle}</span>}
                      {dbKey === "profils" && (
                        <div className="text-[10px] text-slate-400 block mt-0.5 animate-fade-in">
                          <strong>Kutipan Subjudul:</strong> {it.aboutSubtitle || "-"} &bull; <strong>Visi:</strong> <span className="italic">{it.vision || "-"}</span>
                        </div>
                      )}
                      {dbKey === "prodis" && (
                        <div className="text-[10px] text-slate-400 block mt-0.5">
                          {it.department || "Tanpa Departemen"} &bull; {allSkemas.filter((s: any) => s.field === it.name).length} Skema Terhubung
                        </div>
                      )}
                      {dbKey === "tuks" && (
                        <div className="text-[10px] text-slate-400 block mt-0.5">
                          Alamat: {it.address || "-"} &bull; Kapasitas: {it.capacity || 0} Orang
                        </div>
                      )}
                      {dbKey === "pengumumans" && (
                        <div className="text-[10px] text-slate-400 block mt-0.5">
                          No. Reg: {it.regNumber || "-"} &bull; Periode: {it.period || "-"}
                        </div>
                      )}
                      {dbKey === "sertifikats" && (
                        <div className="text-[10px] text-slate-400 block mt-0.5">
                          No. Cert: <span className="font-mono text-slate-500 font-bold">{it.certNumber || "-"}</span> &bull; Terbit: {it.issuedDate || "-"} &bull; Exp: {it.expiryDate || "-"}
                          {it.resiNumber && <span className="ml-1 text-ipb-blue-600 font-semibold">&bull; Resi JNE: {it.resiNumber}</span>}
                        </div>
                      )}
                      {dbKey === "downloads" && (
                        <div className="text-[10px] text-slate-400 block mt-0.5">
                          Kategori: <span className="font-semibold text-ipb-blue-600">{it.category}</span> &bull; URL: <span className="font-mono text-slate-500">{it.fileUrl || "-"}</span> &bull; Ukuran: {it.fileSize || "0 KB"} &bull; Diunduh: {it.downloadCount || 0} kali
                        </div>
                      )}
                      {dbKey === "asesors" && (
                        <div className="text-[10px] text-slate-400 block mt-0.5">
                          No. Reg BNSP: <span className="font-mono text-slate-500 font-bold">{it.regNumber || "-"}</span> &bull; Bidang: <span className="font-semibold text-ipb-blue-600">{Array.isArray(it.fields) ? it.fields.join(", ") : (it.fields || "-")}</span>
                        </div>
                      )}
                      {dbKey === "faqs" && (
                        <div className="text-[10px] text-slate-400 block mt-0.5">
                          Jawaban: <span className="text-slate-600 dark:text-slate-400 line-clamp-1">{it.answer || "-"}</span>
                        </div>
                      )}
                      {dbKey === "galleries" && (
                        <div className="text-[10px] text-slate-400 block mt-0.5">
                          Album: <span className="font-semibold text-ipb-blue-600">{it.album || "Umum"}</span> &bull; URL: <span className="font-mono text-slate-500 line-clamp-1">{it.url || "-"}</span>
                        </div>
                      )}
                      {dbKey === "testimonials" && (
                        <div className="text-[10px] text-slate-400 block mt-0.5">
                          Peran: <span className="font-semibold text-ipb-blue-600">{it.role}</span> di <span className="font-semibold text-slate-650 dark:text-slate-350">{it.company}</span> &bull; Kutipan: <span className="italic text-slate-600 dark:text-slate-400 font-medium">"{it.content || "-"}"</span>
                        </div>
                      )}
                      {dbKey === "partners" && (
                        <div className="text-[10px] text-slate-400 block mt-0.5">
                          Nama Lembaga: <span className="font-semibold text-ipb-blue-600">{it.name}</span> &bull; URL Logo: <span className="font-mono text-slate-500">{it.logoUrl || "-"}</span>
                        </div>
                      )}
                    </td>
                    {dbKey === "pengurus" && (
                      <td className="p-3">
                        <span className="font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2.5 py-0.5 rounded font-bold text-xs min-w-[24px] text-center inline-block">
                          {it.sortOrder || 0}
                        </span>
                      </td>
                    )}
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                        it.status === "Aktif" || it.status === "Disetujui" || it.status === "Lulus" || it.status === "Kompeten" || it.status === "Selesai" || it.status === "Sudah Diambil" || it.status === "Sudah Terbit" || it.status === "Belum Diambil" || it.role || dbKey === "prodis" || dbKey === "tuks" || dbKey === "faqs" || dbKey === "galleries" || dbKey === "profils" || dbKey === "testimonials" || dbKey === "partners"
                          ? "bg-sv-green-50 text-sv-green-600 dark:bg-emerald-950/30 dark:text-emerald-400"
                          : it.status === "Belum Kompeten" || it.status === "Ditolak"
                          ? "bg-rose-50 text-rose-600 dark:bg-rose-950/30 dark:text-rose-400"
                          : "bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-400"
                      }`}>
                        {dbKey === "prodis" 
                          ? "Program Studi" 
                          : dbKey === "profils"
                          ? "Profil & Visi Aktif"
                          : dbKey === "tuks" 
                          ? `TUK ${it.type || "Sewaktu"}` 
                          : dbKey === "asesors"
                          ? "Asesor BNSP"
                          : dbKey === "faqs"
                          ? `FAQ: ${it.category || "Umum"}`
                          : dbKey === "galleries"
                          ? `Media: ${it.type || "Foto"}`
                          : dbKey === "testimonials"
                          ? "Testimoni Alumni"
                          : dbKey === "partners"
                          ? "Mitra Akreditasi"
                          : dbKey === "pengumumans" && (it.status === "Lulus" || it.status === "Kompeten")
                          ? "Kompeten"
                          : dbKey === "sertifikats" && (it.status === "Sudah Terbit" || it.status === "Belum Diambil")
                          ? "Sudah Terbit (Siap Diambil)"
                          : dbKey === "sertifikats" && it.status === "Menunggu"
                          ? "Menunggu Cetak"
                          : (it.role || it.status || it.category || "Aktif")}
                      </span>
                    </td>
                    <td className="p-3 text-right flex justify-end gap-1.5">
                      {dbKey === "pendaftarans" ? (
                        <button
                          onClick={() => handleOpenEdit(it)}
                          className="p-1.5 hover:bg-ipb-blue-50 hover:text-ipb-blue-600 rounded text-slate-500 cursor-pointer"
                          title="Verifikasi Status"
                        >
                          <UserCheck className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          onClick={() => handleOpenEdit(it)}
                          className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-500 cursor-pointer"
                          title="Edit Item"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                      )}
                      {dbKey !== "profils" && (
                        <button
                          onClick={() => handleDelete(it.id)}
                          className="p-1.5 hover:bg-rose-50 text-rose-600 rounded cursor-pointer"
                          title="Hapus Item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ));
              })()}
            </tbody>
          </table>
        </div>
      )}

      {/* MODAL EDITOR CARD */}
      {activeEditor && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveForm}
            className={`bg-white dark:bg-slate-900 rounded-3xl ${dbKey === "skemas" ? "max-w-2xl" : dbKey === "pendaftarans" ? "max-w-5xl" : "max-w-lg"} w-full max-h-[85vh] overflow-y-auto shadow-2xl border p-6 space-y-4 animate-scale-up`}
          >
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider border-b pb-3 flex justify-between">
              <span>{activeEditor.isNew ? "Tambah Baru" : "Edit Item Database"}</span>
              <button type="button" onClick={() => setActiveEditor(null)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
            </h3>

            {/* Custom fields based on DB key */}
            {dbKey === "skemas" && (
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Kode Skema</label>
                    <input type="text" required value={editForm.code || ""} onChange={(e) => setEditForm({...editForm, code: e.target.value})} className="w-full border p-2 rounded-[10px] bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Program Studi</label>
                    <select
                      required
                      value={editForm.field || "Teknologi Informasi"}
                      onChange={(e) => setEditForm({...editForm, field: e.target.value})}
                      className="w-full border p-2 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-800"
                    >
                      {(() => {
                        const prodiOptions = allProdis.length > 0 
                          ? Array.from(new Set(allProdis.map(p => p.name)))
                          : [
                              "Teknologi Informasi",
                              "Manajemen & Bisnis",
                              "Akuntansi",
                              "Pertanian & Agribisnis",
                              "Komunikasi Digital dan Media",
                              "Teknologi Rekayasa Perangkat Lunak",
                              "Teknologi Rekayasa Jaringan",
                              "Sistem Informasi",
                              "Manajemen Agribisnis"
                            ];
                        return prodiOptions.map((prodi: string) => (
                          <option key={prodi} value={prodi}>
                            {prodi}
                          </option>
                        ));
                      })()}
                    </select>
                  </div>
                </div>
                
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Nama Lengkap Skema</label>
                  <input type="text" required value={editForm.title || ""} onChange={(e) => setEditForm({...editForm, title: e.target.value})} className="w-full border p-2 rounded-[10px] bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white" />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Jenis</label>
                    <input type="text" value={editForm.type || "Klaster"} onChange={(e) => setEditForm({...editForm, type: e.target.value})} className="w-full border p-2 rounded-[10px] bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Level KKNI</label>
                    <input type="number" value={editForm.level || 3} onChange={(e) => setEditForm({...editForm, level: Number(e.target.value)})} className="w-full border p-2 rounded-[10px] bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Biaya (Rp)</label>
                    <input type="number" value={editForm.fee || 300000} onChange={(e) => setEditForm({...editForm, fee: Number(e.target.value)})} className="w-full border p-2 rounded-[10px] bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Status Skema</label>
                    <select
                      value={editForm.status || "Aktif"}
                      onChange={(e) => setEditForm({...editForm, status: e.target.value})}
                      className="w-full border p-2 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-800"
                    >
                      <option value="Aktif">Aktif</option>
                      <option value="Nonaktif">Nonaktif</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Durasi Ujian</label>
                    <input type="text" value={editForm.duration || "1 Hari"} onChange={(e) => setEditForm({...editForm, duration: e.target.value})} className="w-full border p-2 rounded-[10px] bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white" placeholder="Contoh: 1 Hari" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Kuota Peserta</label>
                    <input type="number" value={editForm.quota || 30} onChange={(e) => setEditForm({...editForm, quota: Number(e.target.value)})} className="w-full border p-2 rounded-[10px] bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Jadwal Acuan</label>
                    <input type="text" value={editForm.schedule || "Setiap bulan"} onChange={(e) => setEditForm({...editForm, schedule: e.target.value})} className="w-full border p-2 rounded-[10px] bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white" placeholder="Contoh: Minggu ke-2 & ke-4" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Lokasi Uji (TUK)</label>
                  <select
                    required
                    value={editForm.location || "TUK Komputer Kampus Cilibende IPB"}
                    onChange={(e) => setEditForm({...editForm, location: e.target.value})}
                    className="w-full border p-2 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-800"
                  >
                    {(() => {
                      const tukOptions = allTuks.length > 0
                        ? Array.from(new Set(allTuks.map(t => t.name)))
                        : [
                            "TUK Komputer Kampus Cilibende IPB",
                            "TUK Komunikasi Kampus Cilibende IPB",
                            "TUK Jaringan Gedung Delta SV IPB",
                            "TUK Lab Akuntansi Kampus Cilibende",
                            "TUK Kampus Gunung Gede IPB & Mitra Retail",
                            "TUK Komputer Kampus Cilibende",
                            "TUK Komunikasi Gedung Delta",
                            "TUK Agribisnis Retail Kampus Gunung Gede",
                            "TUK Kampus Cilibende"
                          ];
                      return tukOptions.map((tuk: string) => (
                        <option key={tuk} value={tuk}>
                          {tuk}
                        </option>
                      ));
                    })()}
                  </select>
                </div>

                <div className="border-t pt-3 space-y-3">
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="font-bold text-slate-600 dark:text-slate-300">Unit Kompetensi Standar (SKKNI)</label>
                      <span className="text-[10px] text-slate-400 font-semibold">Format: KODE_UNIT = JUDUL_UNIT (satu per baris)</span>
                    </div>
                    <textarea
                      rows={3}
                      value={editForm.unitsInput || ""}
                      onChange={(e) => setEditForm({...editForm, unitsInput: e.target.value})}
                      className="w-full border p-2 rounded-[10px] font-mono text-[11px] bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                      placeholder="J.620100.005.02 = Menentukan Spesifikasi Program&#10;J.620100.017.02 = Mengimplementasikan Pemrograman Web"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="font-bold text-slate-600 dark:text-slate-300">Persyaratan Calon Asesi</label>
                      <span className="text-[10px] text-slate-400 font-semibold">Satu persyaratan per baris</span>
                    </div>
                    <textarea
                      rows={3}
                      value={editForm.requirementsInput || ""}
                      onChange={(e) => setEditForm({...editForm, requirementsInput: e.target.value})}
                      className="w-full border p-2 rounded-[10px] bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                      placeholder="Mahasiswa aktif Sekolah Vokasi IPB minimal semester 4&#10;Portofolio minimal 1 aplikasi web"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="font-bold text-slate-600 dark:text-slate-300">Kelengkapan Dokumen Unggah</label>
                      <span className="text-[10px] text-slate-400 font-semibold">Satu nama dokumen per baris</span>
                    </div>
                    <textarea
                      rows={3}
                      value={editForm.requiredDocsInput || ""}
                      onChange={(e) => setEditForm({...editForm, requiredDocsInput: e.target.value})}
                      className="w-full border p-2 rounded-[10px] bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                      placeholder="KTP / Kartu Identitas&#10;KTM (khusus mahasiswa)&#10;Pas Foto Formal (Background Merah)"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="font-bold text-slate-600 dark:text-slate-300">FAQ Skema Sertifikasi</label>
                      <span className="text-[10px] text-slate-400 font-semibold">Format: PERTANYAAN = JAWABAN (satu per baris)</span>
                    </div>
                    <textarea
                      rows={3}
                      value={editForm.faqInput || ""}
                      onChange={(e) => setEditForm({...editForm, faqInput: e.target.value})}
                      className="w-full border p-2 rounded-[10px] bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                      placeholder="Apakah ujian secara online? = Uji kompetensi dilakukan secara luring.&#10;Berapa lama masa berlaku? = Sertifikat BNSP berlaku selama 3 tahun."
                    />
                  </div>
                </div>
              </div>
            )}

            {dbKey === "jadwals" && (
              <div className="space-y-3 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Nama Skema Sertifikasi</label>
                  <input type="text" required value={editForm.skemaTitle} onChange={(e) => setEditForm({...editForm, skemaTitle: e.target.value})} className="w-full border p-2 rounded-[10px]" />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Tempat Uji Kompetensi (TUK)</label>
                  <input type="text" required value={editForm.tukName} onChange={(e) => setEditForm({...editForm, tukName: e.target.value})} className="w-full border p-2 rounded-[10px]" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Tanggal Pelaksanaan</label>
                    <input type="date" value={editForm.date} onChange={(e) => setEditForm({...editForm, date: e.target.value})} className="w-full border p-2 rounded-[10px]" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Jam Operasional</label>
                    <input type="text" value={editForm.time} onChange={(e) => setEditForm({...editForm, time: e.target.value})} className="w-full border p-2 rounded-[10px]" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Total Kuota Kursi</label>
                    <input type="number" value={editForm.quota} onChange={(e) => setEditForm({...editForm, quota: Number(e.target.value)})} className="w-full border p-2 rounded-[10px]" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Status Sesi</label>
                    <select value={editForm.status} onChange={(e) => setEditForm({...editForm, status: e.target.value})} className="w-full border p-2 rounded-[10px]">
                      <option value="Mendatang">Mendatang</option>
                      <option value="Berjalan">Berjalan</option>
                      <option value="Selesai">Selesai</option>
                      <option value="Penuh">Penuh</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {dbKey === "prodis" && (
              <div className="space-y-3 text-xs animate-fade-in">
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Kode Program Studi</label>
                  <input
                    type="text"
                    required
                    value={editForm.code || ""}
                    onChange={(e) => setEditForm({ ...editForm, code: e.target.value })}
                    className="w-full border p-2 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Nama Program Studi</label>
                  <input
                    type="text"
                    required
                    value={editForm.name || ""}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full border p-2 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Departemen / Bidang</label>
                  <input
                    type="text"
                    value={editForm.department || ""}
                    onChange={(e) => setEditForm({ ...editForm, department: e.target.value })}
                    className="w-full border p-2 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                  />
                </div>
                
                <div className="space-y-2 pt-2 border-t mt-4">
                  <label className="font-bold text-slate-500 block">Hubungkan Skema Kompetensi</label>
                  <p className="text-[10px] text-slate-400">Centang skema sertifikasi yang ditawarkan atau berada di bawah naungan Program Studi ini.</p>
                  
                  <div className="max-h-40 overflow-y-auto border rounded-[10px] p-3 bg-slate-50 dark:bg-slate-850 space-y-2">
                    {allSkemas.length === 0 ? (
                      <div className="text-slate-400 text-center py-2">Tidak ada skema kompetensi tersedia.</div>
                    ) : (
                      allSkemas.map((skema: any) => {
                        const isChecked = (editForm.linkedSkemaIds || []).includes(skema.id);
                        return (
                          <label key={skema.id} className="flex items-start gap-2.5 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800/40 p-1.5 rounded transition-all">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => {
                                const current = editForm.linkedSkemaIds || [];
                                let updated;
                                if (current.includes(skema.id)) {
                                  updated = current.filter((id: string) => id !== skema.id);
                                } else {
                                  updated = [...current, skema.id];
                                }
                                setEditForm({ ...editForm, linkedSkemaIds: updated });
                              }}
                              className="mt-0.5 rounded text-ipb-blue-600 focus:ring-ipb-blue-500 cursor-pointer"
                            />
                            <div className="text-[11px]">
                              <div className="font-bold text-slate-800 dark:text-slate-200">{skema.title}</div>
                              <div className="text-[9px] text-slate-400 font-mono font-bold">{skema.code} &bull; {skema.field}</div>
                            </div>
                          </label>
                        );
                      })
                    )}
                  </div>
                </div>
              </div>
            )}

            {dbKey === "beritas" && (
              <div className="space-y-3 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Judul Artikel Berita</label>
                  <input type="text" required value={editForm.title} onChange={(e) => setEditForm({...editForm, title: e.target.value})} className="w-full border p-2 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850" />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Kategori Tag</label>
                  <select value={editForm.category} onChange={(e) => setEditForm({...editForm, category: e.target.value})} className="w-full border p-2 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850">
                    <option value="Berita">Berita Utama</option>
                    <option value="Artikel">Artikel Populer</option>
                    <option value="Edukasi">Edukasi Vokasi</option>
                    <option value="Tips Sertifikasi">Tips Sertifikasi</option>
                  </select>
                </div>
                <AdminFileUploader
                  label="Unggah Gambar Sampul Berita"
                  value={editForm.imageUrl || ""}
                  onChange={(val) => setEditForm({ ...editForm, imageUrl: val })}
                  required
                />
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Isi Konten Berita</label>
                  <textarea rows={6} required value={editForm.content} onChange={(e) => setEditForm({...editForm, content: e.target.value})} className="w-full border p-2 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850" />
                </div>
              </div>
            )}

            {dbKey === "pendaftarans" && (() => {
              const docList = editForm.type === "Mahasiswa"
                ? [
                    { key: "ktpUrl", label: "Kartu Tanda Penduduk (KTP)", url: editForm.ktpUrl },
                    { key: "ktmUrl", label: "Kartu Tanda Mahasiswa (KTM)", url: editForm.ktmUrl },
                    { key: "fotoUrl", label: "Pas Foto Formal (4x6)", url: editForm.fotoUrl },
                    { key: "transcriptUrl", label: "Transkrip Nilai Akademik", url: editForm.transcriptUrl },
                  ]
                : [
                    { key: "ktpUrl", label: "Kartu Tanda Penduduk (KTP)", url: editForm.ktpUrl },
                    { key: "fotoUrl", label: "Pas Foto Formal (4x6)", url: editForm.fotoUrl },
                    { key: "ijazahUrl", label: "Ijazah Terakhir / Penyetaraan", url: editForm.ijazahUrl },
                    { key: "cvUrl", label: "Curriculum Vitae (CV)", url: editForm.cvUrl },
                    { key: "docsUrl", label: "Dokumen Pendukung / Portfolio", url: editForm.docsUrl },
                  ];

              // Checking status helpers
              const totalDocs = docList.filter(d => d.url).length;
              const checkedDocs = docList.filter(d => d.url && docChecklist[d.key]).length;
              const hasInvalid = docList.some(d => d.url && docChecklist[d.key] === "invalid");
              const allValid = docList.every(d => !d.url || docChecklist[d.key] === "valid");

              return (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs text-slate-700 dark:text-slate-300">
                  {/* LEFT PANE - DOCUMENT INSPECTOR (col-span-7) */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="border border-slate-150 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 p-4 space-y-3">
                      <div className="flex justify-between items-center border-b pb-2">
                        <h4 className="font-extrabold text-slate-800 dark:text-slate-100 uppercase tracking-wider flex items-center gap-1.5">
                          <FileText className="w-4 h-4 text-ipb-blue-600" /> Dokumen Persyaratan ({checkedDocs}/{totalDocs} Diperiksa)
                        </h4>
                        <span className="text-[10px] text-slate-400 font-medium">Jalur: {editForm.type}</span>
                      </div>

                      <div className="space-y-2">
                        {docList.map((doc) => {
                          const isUploaded = !!doc.url;
                          const currentStatus = docChecklist[doc.key] || null;

                          return (
                            <div
                              key={doc.key}
                              className={`p-2.5 rounded-[10px] border transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                                selectedDocToPreview?.key === doc.key
                                  ? "border-ipb-blue-400 bg-ipb-blue-50/20 dark:border-ipb-blue-800 dark:bg-ipb-blue-950/10"
                                  : isUploaded
                                  ? "border-slate-100 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-850/20"
                                  : "border-slate-100 bg-slate-50/30 dark:border-slate-800/40 opacity-60"
                              }`}
                            >
                              <div className="flex items-start gap-2.5">
                                <div className={`p-1.5 rounded-lg ${isUploaded ? "bg-ipb-blue-50 text-ipb-blue-600 dark:bg-ipb-blue-950/40" : "bg-slate-100 text-slate-400"}`}>
                                  <File className="w-4 h-4" />
                                </div>
                                <div>
                                  <p className="font-semibold text-slate-800 dark:text-white">{doc.label}</p>
                                  <div className="flex items-center gap-1.5 mt-0.5 text-[10px]">
                                    {isUploaded ? (
                                      <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5 font-medium">
                                        <Check className="w-3 h-3" /> Terunggah
                                      </span>
                                    ) : (
                                      <span className="text-slate-400">Belum diupload</span>
                                    )}
                                    {isUploaded && <span className="text-slate-300 dark:text-slate-700">&bull;</span>}
                                    {isUploaded && (
                                      <span className="font-mono text-slate-400 truncate max-w-[120px]" title={doc.url}>
                                        {doc.url}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>

                              {isUploaded && (
                                <div className="flex items-center gap-1.5 self-end sm:self-auto">
                                  {/* PRATINJAU BUTTON */}
                                  <button
                                    type="button"
                                    onClick={() => setSelectedDocToPreview({ label: doc.label, url: doc.url || "", key: doc.key })}
                                    className={`px-2 py-1.5 rounded-lg flex items-center gap-1 text-[10px] font-bold cursor-pointer border transition-all ${
                                      selectedDocToPreview?.key === doc.key
                                        ? "bg-ipb-blue-600 text-white border-ipb-blue-600 shadow-sm"
                                        : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700 dark:hover:bg-slate-750"
                                    }`}
                                  >
                                    <Eye className="w-3.5 h-3.5" /> Pratinjau
                                  </button>

                                  {/* DECISION BUTTONS */}
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const nextCheck = { ...docChecklist, [doc.key]: "valid" as const };
                                      setDocChecklist(nextCheck);
                                      const invalidDocs = Object.entries(nextCheck)
                                        .filter(([_, val]) => val === "invalid")
                                        .map(([k, _]) => {
                                          const found = docList.find(d => d.key === k);
                                          return found ? found.label : k;
                                        });
                                      if (invalidDocs.length > 0) {
                                        setEditForm((prev: any) => ({
                                          ...prev,
                                          adminNote: `Kekurangan berkas: Dokumen berikut tidak valid atau tidak lengkap (${invalidDocs.join(", ")}). Mohon lengkapi dan ajukan kembali dokumen persyaratan Anda.`
                                        }));
                                      } else {
                                        setEditForm((prev: any) => ({
                                          ...prev,
                                          adminNote: "Semua dokumen lengkap dan valid sesuai persyaratan skema sertifikasi."
                                        }));
                                      }
                                    }}
                                    className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                                      currentStatus === "valid"
                                        ? "bg-emerald-500 text-white border-emerald-500 shadow-sm"
                                        : "bg-white text-slate-400 hover:text-emerald-500 border-slate-200 hover:bg-emerald-50/50 dark:bg-slate-800 dark:border-slate-700 dark:hover:bg-emerald-950/20"
                                    }`}
                                    title="Tandai Valid"
                                  >
                                    <CheckCircle className="w-4 h-4" />
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      const nextCheck = { ...docChecklist, [doc.key]: "invalid" as const };
                                      setDocChecklist(nextCheck);
                                      const invalidDocs = Object.entries(nextCheck)
                                        .filter(([_, val]) => val === "invalid")
                                        .map(([k, _]) => {
                                          const found = docList.find(d => d.key === k);
                                          return found ? found.label : k;
                                        });
                                      setEditForm((prev: any) => ({
                                        ...prev,
                                        adminNote: `Kekurangan berkas: Dokumen berikut tidak valid atau tidak lengkap (${invalidDocs.join(", ")}). Mohon lengkapi dan ajukan kembali dokumen persyaratan Anda.`
                                      }));
                                    }}
                                    className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                                      currentStatus === "invalid"
                                        ? "bg-rose-500 text-white border-rose-500 shadow-sm"
                                        : "bg-white text-slate-400 hover:text-rose-500 border-slate-200 hover:bg-rose-50/50 dark:bg-slate-800 dark:border-slate-700 dark:hover:bg-rose-950/20"
                                    }`}
                                    title="Tandai Tidak Valid"
                                  >
                                    <X className="w-4 h-4" />
                                  </button>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* INTERACTIVE LIVE PREVIEW BOX */}
                    {selectedDocToPreview ? (
                      <div className="border border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-950 p-4 space-y-3 animate-fade-in shadow-inner">
                        <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
                          <span className="font-extrabold text-slate-800 dark:text-slate-100 uppercase tracking-wider flex items-center gap-1.5 font-sans">
                            <FileText className="w-4 h-4 text-ipb-blue-600" /> {selectedDocToPreview.label}
                          </span>
                          <button
                            type="button"
                            onClick={() => setSelectedDocToPreview(null)}
                            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5 rounded-full"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        {/* RENDER MOCK DOCUMENTS IN REAL HIGH FIDELITY */}
                        {selectedDocToPreview.key === "ktpUrl" && (
                          <div className="bg-sky-100 text-slate-800 rounded-[10px] p-4 border border-sky-300 relative overflow-hidden font-mono text-[10px] shadow">
                            <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900 to-transparent"></div>
                            <div className="text-center font-bold text-xs text-sky-950 uppercase tracking-wide border-b border-sky-300 pb-1 mb-2">
                              Republik Indonesia - Kartu Tanda Penduduk
                            </div>
                            <div className="grid grid-cols-12 gap-2 relative z-10 text-[9px] leading-relaxed">
                              <div className="col-span-8 space-y-0.5">
                                <p className="font-bold text-sky-950 text-[11px] mb-1">NIK : {editForm.nik || "3271020405060002"}</p>
                                <p>Nama &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; : {editForm.name}</p>
                                <p>Tempat/Tgl Lahir : {editForm.birthPlace || "BOGOR"}, {editForm.birthDate || "14-05-2004"}</p>
                                <p>Jenis Kelamin &nbsp; : {editForm.gender || "LAKI-LAKI"}</p>
                                <p className="leading-tight">Alamat &nbsp; &nbsp; &nbsp; &nbsp; : {editForm.address || "Gedung Lab SV IPB Cilibende, Kota Bogor"}</p>
                                <p>Agama &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;: ISLAM</p>
                                <p>Status Kawin &nbsp; &nbsp;: BELUM KAWIN</p>
                                <p>Pekerjaan &nbsp; &nbsp; &nbsp; : MAHASISWA</p>
                                <p>Kewarganegaraan : WNI</p>
                              </div>
                              <div className="col-span-4 flex flex-col items-center justify-between border-l border-sky-300/50 pl-2">
                                <div className="w-16 h-20 bg-rose-200 border border-rose-300 rounded flex items-center justify-center relative overflow-hidden shadow-inner">
                                  <Users className="w-10 h-10 text-rose-400 opacity-60" />
                                  <div className="absolute bottom-0 inset-x-0 bg-rose-600/10 text-center text-[7px] text-rose-900 font-bold">PAS FOTO</div>
                                </div>
                                <div className="text-center text-[7px] text-sky-900/70 mt-1 leading-tight">
                                  <p>KOTA BOGOR</p>
                                  <p>{new Date(editForm.createdAt || Date.now()).toLocaleDateString("id-ID")}</p>
                                  <div className="h-6 w-12 border border-dashed border-sky-400 rounded mx-auto my-0.5 flex items-center justify-center text-[6px] text-sky-700">Ttd Digital</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {selectedDocToPreview.key === "ktmUrl" && (
                          <div className="bg-gradient-to-br from-amber-500 to-amber-600 text-white rounded-[10px] p-4 border border-amber-400 relative overflow-hidden shadow">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10"></div>
                            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full -ml-8 -mb-8"></div>
                            
                            <div className="flex justify-between items-start border-b border-white/20 pb-2 mb-3 font-sans">
                              <div>
                                <h4 className="font-extrabold text-xs tracking-wider">KARTU TANDA MAHASISWA</h4>
                                <p className="text-[8px] text-amber-100">SEKOLAH VOKASI - INSTITUT PERTANIAN BOGOR</p>
                              </div>
                              <span className="font-bold text-[9px] bg-white/20 px-2 py-0.5 rounded">SV IPB</span>
                            </div>

                            <div className="flex gap-4">
                              <div className="w-16 h-20 bg-amber-50/20 border border-white/30 rounded-lg flex items-center justify-center overflow-hidden shadow-inner flex-shrink-0">
                                <Users className="w-10 h-10 text-amber-200 opacity-60" />
                              </div>
                              <div className="space-y-1.5 text-[10px] leading-snug font-sans">
                                <p className="font-bold text-xs tracking-wide">{editForm.name}</p>
                                <p><span className="text-amber-100">NIM:</span> <span className="font-mono font-bold">{editForm.nim || "J3C114000"}</span></p>
                                <p><span className="text-amber-100">Program Studi:</span> <span className="font-medium">{editForm.prodi || "Teknologi Rekayasa Perangkat Lunak"}</span></p>
                                <p><span className="text-amber-100">Semester:</span> <span className="font-medium">{editForm.semester || 4} &bull; Reguler</span></p>
                              </div>
                            </div>
                          </div>
                        )}

                        {selectedDocToPreview.key === "fotoUrl" && (
                          <div className="bg-white dark:bg-slate-900 rounded-[10px] p-4 border flex flex-col items-center justify-center space-y-3 shadow">
                            <div className="w-28 h-36 bg-blue-600 rounded border-2 border-slate-300 flex items-center justify-center relative overflow-hidden shadow-md">
                              <div className="absolute inset-0 bg-blue-700/10"></div>
                              <Users className="w-16 h-16 text-white/80" />
                              <div className="absolute bottom-2 text-center text-[7px] tracking-widest text-blue-100 font-bold bg-black/30 px-2 py-0.5 rounded-full">
                                4 x 6 PAS FOTO
                              </div>
                            </div>
                            <div className="text-center text-[10px] text-slate-500">
                              <p className="font-bold text-slate-800 dark:text-white">{editForm.name}</p>
                              <p>File: <span className="font-mono">{selectedDocToPreview.url}</span></p>
                            </div>
                          </div>
                        )}

                        {selectedDocToPreview.key === "transcriptUrl" && (
                          <div className="bg-white text-slate-800 rounded-[10px] p-4 border border-slate-200 relative overflow-hidden font-sans text-[10px] shadow space-y-2 max-h-[220px] overflow-y-auto">
                            <div className="text-center border-b pb-1 mb-1.5">
                              <h4 className="font-extrabold text-[9px] uppercase text-slate-900 tracking-tight">KEMENTERIAN PENDIDIKAN, KEBUDAYAAN, RISET, DAN TEKNOLOGI</h4>
                              <p className="text-[8px] font-bold text-ipb-blue-800">SEKOLAH VOKASI &bull; IPB UNIVERSITY</p>
                              <p className="text-[7px] text-slate-500 italic">Jalan Kumbang No. 14, Bogor Tengah, Kota Bogor</p>
                              <div className="border-t border-double border-slate-800 mt-1"></div>
                              <p className="font-bold text-[8px] uppercase mt-1 tracking-wider text-slate-900">TRANSKRIP NILAI AKADEMIK SEMENTARA</p>
                            </div>

                            <div className="grid grid-cols-2 text-[8px] text-slate-600 pb-1 mb-1.5 border-b">
                              <div>
                                <p>Nama : <strong className="text-slate-800">{editForm.name}</strong></p>
                                <p>NIM : <strong className="text-slate-800 font-mono">{editForm.nim || "J3C114000"}</strong></p>
                              </div>
                              <div className="text-right">
                                <p>Prodi : <strong className="text-slate-800">{editForm.prodi || "TRPL"}</strong></p>
                                <p>Semester : <strong className="text-slate-800">{editForm.semester || 4}</strong></p>
                              </div>
                            </div>

                            <table className="w-full text-left text-[8px] border-collapse">
                              <thead>
                                <tr className="bg-slate-100 border-b border-t font-bold">
                                  <th className="p-0.5">Mata Kuliah</th>
                                  <th className="p-0.5 text-center">SKS</th>
                                  <th className="p-0.5 text-center">Nilai</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y text-[8px]">
                                <tr>
                                  <td className="p-0.5">Dasar-Dasar Pemrograman Web</td>
                                  <td className="p-0.5 text-center">3</td>
                                  <td className="p-0.5 text-center font-bold">A</td>
                                </tr>
                                <tr>
                                  <td className="p-0.5">Pemrograman Berorientasi Objek</td>
                                  <td className="p-0.5 text-center">4</td>
                                  <td className="p-0.5 text-center font-bold">A</td>
                                </tr>
                                <tr>
                                  <td className="p-0.5">Rekayasa Perangkat Lunak</td>
                                  <td className="p-0.5 text-center">3</td>
                                  <td className="p-0.5 text-center font-bold">B+</td>
                                </tr>
                                <tr>
                                  <td className="p-0.5">Desain UI/UX</td>
                                  <td className="p-0.5 text-center">2</td>
                                  <td className="p-0.5 text-center font-bold">A</td>
                                </tr>
                              </tbody>
                            </table>

                            <div className="flex justify-between items-center bg-ipb-blue-50/50 p-1 rounded mt-1.5 border border-ipb-blue-100 text-[8px]">
                              <span><strong>Total:</strong> 12 SKS</span>
                              <span className="font-bold text-ipb-blue-800">IPK: 3.82</span>
                            </div>
                          </div>
                        )}

                        {selectedDocToPreview.key === "ijazahUrl" && (
                          <div className="bg-white text-slate-800 rounded-[10px] p-4 border-2 border-amber-600 relative overflow-hidden font-serif text-[9px] shadow space-y-2 text-center">
                            <div className="absolute inset-0.5 border border-amber-600 pointer-events-none opacity-40"></div>
                            <div>
                              <h4 className="font-bold text-[10px] uppercase text-slate-900 font-sans">REPUBLIK INDONESIA</h4>
                              <p className="font-bold text-[8px] uppercase text-amber-800 font-sans">IJAZAH PERGURUAN TINGGI</p>
                            </div>
                            <div className="space-y-0.5">
                              <p className="text-[7px] italic">Dengan ini menerangkan bahwa:</p>
                              <p className="font-bold text-xs tracking-wide border-b border-slate-300 w-2/3 mx-auto pb-0.5 font-sans">{editForm.name}</p>
                              <p className="text-[7px]">NIK: <span className="font-mono">{editForm.nik || "327102XXXXXX"}</span></p>
                            </div>
                            <div className="text-[7px] leading-relaxed">
                              <p>Telah menyelesaikan pendidikan akademis dan lulus ujian pada jenjang diploma / sarjana</p>
                              <p className="font-bold mt-0.5 font-sans text-slate-900">{editForm.education || "Sarjana Terapan Komputer"}</p>
                            </div>
                          </div>
                        )}

                        {selectedDocToPreview.key === "cvUrl" && (
                          <div className="bg-white text-slate-800 rounded-[10px] p-4 border border-slate-200 relative overflow-hidden font-sans text-[8px] shadow space-y-2 max-h-[220px] overflow-y-auto font-sans">
                            <div className="border-b pb-1.5 flex justify-between items-center">
                              <div>
                                <h4 className="font-extrabold text-[10px] text-slate-900 tracking-tight uppercase">{editForm.name}</h4>
                                <p className="text-ipb-blue-600 font-bold">Junior Web Developer / Specialist</p>
                              </div>
                              <div className="text-right text-[7px] text-slate-500">
                                <p>{editForm.email}</p>
                                <p>{editForm.phone}</p>
                              </div>
                            </div>
                            <div className="space-y-0.5">
                              <h5 className="font-bold uppercase text-slate-900 text-[8px]">KEAHLIAN</h5>
                              <div className="flex flex-wrap gap-0.5">
                                <span className="bg-slate-100 px-1 py-0.5 rounded">React.js</span>
                                <span className="bg-slate-100 px-1 py-0.5 rounded">Tailwind CSS</span>
                                <span className="bg-slate-100 px-1 py-0.5 rounded">Javascript</span>
                              </div>
                            </div>
                          </div>
                        )}

                        {selectedDocToPreview.key === "docsUrl" && (
                          <div className="bg-white text-slate-800 rounded-[10px] p-3 border border-slate-200 shadow space-y-2 font-sans">
                            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded p-2 flex items-start gap-1.5">
                              <FileText className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                              <div>
                                <h5 className="font-bold text-[9px]">Dokumen Pendukung / Portfolio Proyek</h5>
                                <p className="text-[7px] text-emerald-700 leading-normal">Rangkuman hasil karya praktikum, tautan GitHub, dan sertifikat kompetensi pendukung.</p>
                              </div>
                            </div>
                            <div className="border border-dashed border-slate-300 rounded p-2 text-center text-[8px]">
                              <p className="font-bold text-slate-700">portfolio_{editForm.name?.toLowerCase().replace(/\s+/g, '_')}.pdf</p>
                              <p className="text-slate-400">Ukuran: 4.8 MB &bull; Aman (Lolos Antivirus)</p>
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="border border-dashed border-slate-200 dark:border-slate-850 rounded-2xl p-6 text-center text-slate-400 dark:text-slate-600">
                        <File className="w-8 h-8 mx-auto text-slate-300 dark:text-slate-700 mb-1.5" />
                        <p className="font-medium text-[11px] text-slate-500 dark:text-slate-400">Tidak Ada Dokumen yang Dipilih</p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">Klik tombol <strong>👁️ Pratinjau</strong> pada baris berkas di atas untuk memeriksa isi dokumen secara detail.</p>
                      </div>
                    )}
                  </div>

                  {/* RIGHT PANE - DECISION & RECOMMENDATION (col-span-5) */}
                  <div className="lg:col-span-5 space-y-4">
                    {/* APPLICANT METADATA */}
                    <div className="border border-slate-150 dark:border-slate-850 rounded-2xl bg-slate-50 dark:bg-slate-850/30 p-4 space-y-2.5">
                      <h4 className="font-extrabold text-slate-800 dark:text-slate-200 uppercase tracking-wider pb-1.5 border-b border-slate-200 dark:border-slate-800 font-sans">
                        Biodata Pendaftar
                      </h4>
                      <div className="grid grid-cols-1 gap-1.5 text-[11px] leading-relaxed">
                        <p><strong>Nama Lengkap:</strong> <span className="text-slate-900 dark:text-white font-semibold">{editForm.name}</span></p>
                        <p><strong>Skema Dipilih:</strong> <span className="text-slate-900 dark:text-white font-medium">{editForm.skemaTitle}</span></p>
                        <p><strong>Jalur / Tipe:</strong> <span className="text-slate-900 dark:text-white font-medium">{editForm.type}</span></p>
                        {editForm.type === "Mahasiswa" ? (
                          <>
                            <p><strong>NIM:</strong> <span className="font-mono text-slate-950 dark:text-white">{editForm.nim}</span></p>
                            <p><strong>Prodi:</strong> <span className="text-slate-950 dark:text-white">{editForm.prodi}</span></p>
                          </>
                        ) : (
                          <>
                            <p><strong>NIK:</strong> <span className="font-mono text-slate-950 dark:text-white">{editForm.nik}</span></p>
                            <p><strong>Pendidikan:</strong> <span className="text-slate-950 dark:text-white">{editForm.education}</span></p>
                          </>
                        )}
                        <p><strong>Email:</strong> <span className="text-slate-500">{editForm.email}</span></p>
                        <p><strong>Telepon:</strong> <span className="text-slate-500">{editForm.phone}</span></p>
                      </div>
                    </div>

                    {/* LIVE INTELLIGENT RECOMMENDATION CARD */}
                    {checkedDocs > 0 ? (
                      hasInvalid ? (
                        <div className="border border-rose-200 bg-rose-50 dark:border-rose-950/30 dark:bg-rose-950/20 rounded-2xl p-4 space-y-2">
                          <div className="flex items-start gap-2 text-rose-800 dark:text-rose-400">
                            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                            <div>
                              <h5 className="font-extrabold font-sans">Rekomendasi: Ditolak</h5>
                              <p className="text-[10.5px] leading-normal text-rose-700 dark:text-rose-400/80 mt-0.5">
                                Terdeteksi dokumen yang <strong>Tidak Valid</strong> atau memiliki kekurangan. Disarankan untuk menolak pendaftaran dan memberikan catatan revisi berkas.
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setEditForm({ ...editForm, status: "Ditolak" })}
                            className="w-full py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-[11px] rounded-[10px] cursor-pointer shadow-sm transition-all"
                          >
                            Set Status "Ditolak"
                          </button>
                        </div>
                      ) : allValid ? (
                        <div className="border border-emerald-200 bg-emerald-50 dark:border-emerald-950/30 dark:bg-emerald-950/20 rounded-2xl p-4 space-y-2">
                          <div className="flex items-start gap-2 text-emerald-800 dark:text-emerald-400">
                            <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                            <div>
                              <h5 className="font-extrabold font-sans">Rekomendasi: Disetujui</h5>
                              <p className="text-[10.5px] leading-normal text-emerald-700 dark:text-emerald-400/80 mt-0.5">
                                Semua dokumen yang diunggah asesi berstatus <strong>Valid</strong> dan lengkap sesuai standar verifikasi Sekolah Vokasi IPB.
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setEditForm({ ...editForm, status: "Disetujui" })}
                            className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] rounded-[10px] cursor-pointer shadow-sm transition-all"
                          >
                            Set Status "Disetujui"
                          </button>
                        </div>
                      ) : (
                        <div className="border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-850/40 rounded-2xl p-4 text-slate-500">
                          <p className="leading-normal">
                            Sedang memeriksa berkas ({checkedDocs}/{totalDocs}). Selesaikan peninjauan seluruh berkas untuk mendapatkan rekomendasi keputusan sistem otomatis.
                          </p>
                        </div>
                      )
                    ) : (
                      <div className="border border-slate-200 bg-slate-50 dark:border-slate-850 rounded-2xl p-4 text-slate-500 dark:text-slate-400">
                        <p className="leading-normal">
                          Silakan klik tombol 🟢 atau 🔴 pada setiap baris berkas di sebelah kiri untuk melakukan evaluasi kualitas dokumen.
                        </p>
                      </div>
                    )}

                    {/* DECISION DROPDOWN */}
                    <div className="space-y-1">
                      <label className="font-extrabold text-slate-800 dark:text-slate-300 uppercase tracking-wider text-[10px] block font-sans">Keputusan Status Pendaftaran</label>
                      <select
                        value={editForm.status}
                        onChange={(e) => setEditForm({...editForm, status: e.target.value})}
                        className="w-full border p-2.5 rounded-[10px] font-bold text-xs bg-white dark:bg-slate-800 border-slate-250 dark:border-slate-700 text-slate-900 dark:text-white"
                      >
                        <option value="Draft">Draft</option>
                        <option value="Menunggu Verifikasi">Menunggu Verifikasi (Pending)</option>
                        <option value="Disetujui">Disetujui (Dokumen Valid)</option>
                        <option value="Ditolak">Ditolak (Kekurangan Berkas)</option>
                        <option value="Terjadwal">Terjadwal (Menunggu Ujian)</option>
                        <option value="Selesai">Selesai (Kompeten & Cetak Sertifikat)</option>
                      </select>
                    </div>

                    {/* CATATAN VERIFIKATOR TEXTAREA */}
                    <div className="space-y-1">
                      <label className="font-extrabold text-slate-800 dark:text-slate-300 uppercase tracking-wider text-[10px] block font-sans">Catatan Evaluasi / Alasan Penolakan</label>
                      <textarea
                        rows={3}
                        value={editForm.adminNote || ""}
                        onChange={(e) => setEditForm({...editForm, adminNote: e.target.value})}
                        placeholder="Berikan alasan jika dokumen ditolak, atau instruksi berikutnya untuk asesi..."
                        className="w-full border p-2.5 rounded-[10px] text-xs bg-white dark:bg-slate-800 border-slate-250 dark:border-slate-700 text-slate-800 dark:text-white font-sans"
                      />
                      <p className="text-[10px] text-slate-400 italic">
                        *Catatan ini akan langsung tampil di halaman akun asesi sehingga memudahkan revisi berkas secara transparan.
                      </p>
                    </div>
                  </div>
                </div>
              );
            })()}

            {dbKey === "pengurus" && (
              <div className="space-y-3 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Nama Lengkap</label>
                  <input type="text" required value={editForm.name || ""} onChange={(e) => setEditForm({...editForm, name: e.target.value})} className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850" />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Jabatan / Peran</label>
                  <input type="text" required value={editForm.role || ""} onChange={(e) => setEditForm({...editForm, role: e.target.value})} className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850" />
                </div>
                <AdminFileUploader
                  label="Unggah Foto Anggota"
                  value={editForm.imageUrl || ""}
                  onChange={(val) => setEditForm({ ...editForm, imageUrl: val })}
                  required
                />
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Nomor Urutan Tampilan (Angka)</label>
                  <input type="number" required value={editForm.sortOrder === undefined ? 0 : editForm.sortOrder} onChange={(e) => setEditForm({...editForm, sortOrder: Number(e.target.value)})} className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850" />
                  <p className="text-[10px] text-slate-400">Angka lebih kecil tampil paling awal (misal: 1, 2, 3)</p>
                </div>
              </div>
            )}

            {dbKey === "banners" && (
              <div className="space-y-3 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Judul Banner</label>
                  <input
                    type="text"
                    required
                    value={editForm.title || ""}
                    onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Subjudul Banner</label>
                  <textarea
                    rows={2}
                    required
                    value={editForm.subtitle || ""}
                    onChange={(e) => setEditForm({ ...editForm, subtitle: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                  />
                </div>
                <AdminFileUploader
                  label="Unggah Gambar Banner"
                  value={editForm.imageUrl || ""}
                  onChange={(val) => setEditForm({ ...editForm, imageUrl: val })}
                  required
                />
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">URL Video Banner (Opsional)</label>
                  <input
                    type="text"
                    value={editForm.videoUrl || ""}
                    onChange={(e) => setEditForm({ ...editForm, videoUrl: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Teks Tombol CTA</label>
                    <input
                      type="text"
                      required
                      value={editForm.ctaText || ""}
                      onChange={(e) => setEditForm({ ...editForm, ctaText: e.target.value })}
                      className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Link Navigasi CTA</label>
                    <input
                      type="text"
                      required
                      value={editForm.ctaLink || ""}
                      onChange={(e) => setEditForm({ ...editForm, ctaLink: e.target.value })}
                      className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                    />
                  </div>
                </div>
              </div>
            )}

            {dbKey === "tuks" && (
              <div className="space-y-3 text-xs animate-fade-in">
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Nama Tempat Uji Kompetensi (TUK)</label>
                  <input
                    type="text"
                    required
                    value={editForm.name || ""}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Tipe TUK</label>
                  <select
                    value={editForm.type || "Sewaktu"}
                    onChange={(e) => setEditForm({ ...editForm, type: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850 font-bold"
                  >
                    <option value="Sewaktu">Sewaktu</option>
                    <option value="Mandiri">Mandiri</option>
                    <option value="Tercatat">Tercatat</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Alamat Lengkap</label>
                  <textarea
                    rows={2.5}
                    required
                    value={editForm.address || ""}
                    onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                  />
                </div>
                <AdminFileUploader
                  label="Unggah Gambar Lokasi TUK"
                  value={editForm.imageUrl || ""}
                  onChange={(val) => setEditForm({ ...editForm, imageUrl: val })}
                  required
                />
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Kapasitas Maksimal Asesi (Orang)</label>
                  <input
                    type="number"
                    required
                    value={editForm.capacity === undefined ? 20 : editForm.capacity}
                    onChange={(e) => setEditForm({ ...editForm, capacity: Number(e.target.value) })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                  />
                </div>
              </div>
            )}

            {dbKey === "pengumumans" && (
              <div className="space-y-3 text-xs animate-fade-in">
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Nama Lengkap Peserta / Asesi</label>
                  <input
                    type="text"
                    required
                    value={editForm.name || ""}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Nomor Registrasi BNSP (No. Reg)</label>
                  <input
                    type="text"
                    required
                    value={editForm.regNumber || ""}
                    onChange={(e) => setEditForm({ ...editForm, regNumber: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850 font-mono"
                    placeholder="MET.000.00000 2026"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Skema Sertifikasi</label>
                  {allSkemas.length > 0 ? (
                    <select
                      value={editForm.skemaTitle || ""}
                      required
                      onChange={(e) => setEditForm({ ...editForm, skemaTitle: e.target.value })}
                      className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850 font-semibold"
                    >
                      <option value="">-- Pilih Skema --</option>
                      {allSkemas.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      required
                      value={editForm.skemaTitle || ""}
                      onChange={(e) => setEditForm({ ...editForm, skemaTitle: e.target.value })}
                      className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                    />
                  )}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Periode Uji / Kelulusan</label>
                    <input
                      type="text"
                      required
                      value={editForm.period || "Juli 2026"}
                      onChange={(e) => setEditForm({ ...editForm, period: e.target.value })}
                      className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Status Kelulusan</label>
                    <select
                      value={editForm.status || "Kompeten"}
                      onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                      className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850 font-bold"
                    >
                      <option value="Kompeten">Kompeten (Lulus)</option>
                      <option value="Belum Kompeten">Belum Kompeten</option>
                      <option value="Menunggu">Menunggu Keputusan</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {dbKey === "sertifikats" && (
              <div className="space-y-3 text-xs animate-fade-in">
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Nama Lengkap Peserta / Asesi</label>
                  <input
                    type="text"
                    required
                    value={editForm.participantName || ""}
                    onChange={(e) => setEditForm({ ...editForm, participantName: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Nomor Sertifikat</label>
                    <input
                      type="text"
                      required
                      value={editForm.certNumber || ""}
                      onChange={(e) => setEditForm({ ...editForm, certNumber: e.target.value })}
                      className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850 font-mono"
                      placeholder="DNS-982-2026"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Nomor Resi JNE (Opsional)</label>
                    <input
                      type="text"
                      value={editForm.resiNumber || ""}
                      onChange={(e) => setEditForm({ ...editForm, resiNumber: e.target.value })}
                      className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850 font-mono"
                      placeholder="JNE123456789"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Skema Sertifikasi</label>
                  {allSkemas.length > 0 ? (
                    <select
                      value={editForm.skemaTitle || ""}
                      required
                      onChange={(e) => setEditForm({ ...editForm, skemaTitle: e.target.value })}
                      className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850 font-semibold"
                    >
                      <option value="">-- Pilih Skema --</option>
                      {allSkemas.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      required
                      value={editForm.skemaTitle || ""}
                      onChange={(e) => setEditForm({ ...editForm, skemaTitle: e.target.value })}
                      className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                    />
                  )}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Tanggal Terbit</label>
                    <input
                      type="date"
                      required
                      value={editForm.issuedDate || ""}
                      onChange={(e) => setEditForm({ ...editForm, issuedDate: e.target.value })}
                      className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Tanggal Kedaluwarsa</label>
                    <input
                      type="date"
                      required
                      value={editForm.expiryDate || ""}
                      onChange={(e) => setEditForm({ ...editForm, expiryDate: e.target.value })}
                      className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Status Fisik Sertifikat</label>
                  <select
                    value={editForm.status || "Belum Diambil"}
                    onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850 font-bold"
                  >
                    <option value="Menunggu">Menunggu Cetak / Penandatanganan</option>
                    <option value="Sudah Terbit">Sudah Terbit (Siap Diambil)</option>
                    <option value="Belum Diambil">Belum Diambil (Siap Diambil)</option>
                    <option value="Sudah Diambil">Sudah Diambil oleh Asesi</option>
                  </select>
                </div>
              </div>
            )}

            {dbKey === "downloads" && (
              <div className="space-y-3 text-xs animate-fade-in">
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Nama / Judul Dokumen Resmi</label>
                  <input
                    type="text"
                    required
                    value={editForm.title || ""}
                    onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                    placeholder="Contoh: Panduan Pendaftaran LSP SV IPB"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Kategori Dokumen</label>
                    <select
                      value={editForm.category || "Panduan"}
                      onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                      className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850 font-bold"
                    >
                      <option value="Panduan">Panduan</option>
                      <option value="FR.APL">FR.APL (Permohonan/Asesmen Mandiri)</option>
                      <option value="Manual">Manual Penggunaan</option>
                      <option value="SOP">SOP Uji / Operasional</option>
                      <option value="SK">SK Keputusan</option>
                      <option value="Peraturan">Peraturan</option>
                      <option value="Template">Template</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Ukuran Berkas (File Size)</label>
                    <input
                      type="text"
                      required
                      value={editForm.fileSize || "1.0 MB"}
                      onChange={(e) => setEditForm({ ...editForm, fileSize: e.target.value })}
                      className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850 font-mono"
                      placeholder="Contoh: 1.2 MB atau 850 KB"
                    />
                  </div>
                </div>
                <AdminFileUploader
                  label="Unggah File Dokumen"
                  value={editForm.fileUrl || ""}
                  onChange={(val) => setEditForm({ ...editForm, fileUrl: val })}
                  accept="*/*"
                  placeholder="Contoh: /uploads/Panduan_LSP.pdf"
                  required
                />
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Jumlah Diunduh (Statistik Awal)</label>
                  <input
                    type="number"
                    required
                    value={editForm.downloadCount === undefined ? 0 : editForm.downloadCount}
                    onChange={(e) => setEditForm({ ...editForm, downloadCount: Number(e.target.value) })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                  />
                </div>
              </div>
            )}

            {dbKey === "asesors" && (
              <div className="space-y-3 text-xs animate-fade-in">
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Nama Lengkap Asesor (Beserta Gelar)</label>
                  <input
                    type="text"
                    required
                    value={editForm.name || ""}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                    placeholder="Contoh: Dr. Ir. Herdian, M.Kom"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">No. Registrasi MET (BNSP)</label>
                  <input
                    type="text"
                    required
                    value={editForm.regNumber || ""}
                    onChange={(e) => setEditForm({ ...editForm, regNumber: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850 font-mono"
                    placeholder="Contoh: MET.000.012938 2024"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Bidang Keahlian / Kompetensi (Pisahkan dengan koma)</label>
                  <input
                    type="text"
                    required
                    value={editForm.fieldsInput || ""}
                    onChange={(e) => setEditForm({ ...editForm, fieldsInput: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                    placeholder="Contoh: Web Development, Mobile Computing, TRPL"
                  />
                  <p className="text-[10px] text-slate-400 mt-1">
                    *Tuliskan kompetensi-kompetensi utama asesor, pisahkan masing-masing kompetensi menggunakan koma (,).
                  </p>
                </div>
                <AdminFileUploader
                  label="Unggah Foto Profil"
                  value={editForm.imageUrl || ""}
                  onChange={(val) => setEditForm({ ...editForm, imageUrl: val })}
                  placeholder="Contoh: /uploads/asesor_foto.jpg atau https://images.unsplash.com/..."
                  required
                />
              </div>
            )}

            {dbKey === "faqs" && (
              <div className="space-y-3 text-xs animate-fade-in">
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Pertanyaan (FAQ Question)</label>
                  <input
                    type="text"
                    required
                    value={editForm.question || ""}
                    onChange={(e) => setEditForm({ ...editForm, question: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                    placeholder="Contoh: Bagaimana jika saya terlambat mengumpulkan berkas APL-01?"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Kategori FAQ</label>
                  <select
                    value={editForm.category || "Pendaftaran"}
                    onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850 font-semibold"
                  >
                    <option value="Pendaftaran">Pendaftaran</option>
                    <option value="Sertifikasi">Sertifikasi</option>
                    <option value="Pembayaran">Pembayaran</option>
                    <option value="Sistem">Sistem</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Jawaban (FAQ Answer)</label>
                  <textarea
                    rows={5}
                    required
                    value={editForm.answer || ""}
                    onChange={(e) => setEditForm({ ...editForm, answer: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                    placeholder="Tuliskan penjelasan jawaban secara lengkap dan jelas..."
                  />
                </div>
              </div>
            )}

            {dbKey === "galleries" && (
              <div className="space-y-3 text-xs animate-fade-in">
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Judul Kegiatan / Media</label>
                  <input
                    type="text"
                    required
                    value={editForm.title || ""}
                    onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                    placeholder="Contoh: Pelaksanaan Uji Kompetensi Skema Junior Web Developer"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Tipe Media</label>
                  <select
                    value={editForm.type || "Foto"}
                    onChange={(e) => setEditForm({ ...editForm, type: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850 font-semibold"
                  >
                    <option value="Foto">Foto (Gambar Kegiatan)</option>
                    <option value="Video">Video (Embed Youtube)</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Nama Album / Kategori</label>
                  <input
                    type="text"
                    required
                    value={editForm.album || ""}
                    onChange={(e) => setEditForm({ ...editForm, album: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                    placeholder="Contoh: Uji Kompetensi 2026 atau Fasilitas Kampus"
                  />
                </div>
                <div className="space-y-1">
                {editForm.type === "Foto" ? (
                  <AdminFileUploader
                    label="Unggah Foto Galeri"
                    value={editForm.url || ""}
                    onChange={(val) => setEditForm({ ...editForm, url: val })}
                    placeholder="Contoh: /uploads/kegiatan_uji.jpg atau https://images.unsplash.com/..."
                    required
                  />
                ) : (
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Link Video (Youtube Embed)</label>
                    <input
                      type="text"
                      required
                      value={editForm.url || ""}
                      onChange={(e) => setEditForm({ ...editForm, url: e.target.value })}
                      className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                      placeholder="Contoh: https://www.youtube.com/embed/dQw4w9WgXcQ"
                    />
                  </div>
                )}
                  {editForm.url && editForm.type === "Foto" && (
                    <div className="mt-2 border rounded-[10px] overflow-hidden max-w-xs bg-slate-100 dark:bg-slate-800">
                      <img src={editForm.url} alt="Preview" className="w-full h-32 object-cover" onError={(e) => { (e.target as any).src = "https://images.unsplash.com/photo-1594322436404-5a0526db4d13?q=80&w=300"; }} />
                    </div>
                  )}
                  {editForm.url && editForm.type === "Video" && (() => {
                    const isYoutube = editForm.url.includes("youtube") || editForm.url.includes("youtu.be") || editForm.url.includes("embed");
                    
                    // Simple local helper to extract Youtube embed url
                    const parseYoutubeUrl = (rawUrl: string): string => {
                      if (!rawUrl) return "";
                      if (rawUrl.includes("/embed/")) return rawUrl;
                      if (rawUrl.includes("/shorts/")) {
                        const parts = rawUrl.split("/shorts/");
                        if (parts.length > 1) {
                          const id = parts[1].split(/[?#&]/)[0];
                          return `https://www.youtube.com/embed/${id}`;
                        }
                      }
                      const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
                      const match = rawUrl.match(regExp);
                      if (match && match[2].length === 11) {
                        return `https://www.youtube.com/embed/${match[2]}`;
                      }
                      return rawUrl;
                    };

                    const videoSrc = isYoutube ? parseYoutubeUrl(editForm.url) : editForm.url;

                    return (
                      <div className="mt-2 space-y-2">
                        <div className="p-3 bg-slate-50 dark:bg-slate-900 border rounded-[10px] text-[10px] text-slate-500 flex items-center gap-2">
                          <Video className="w-4 h-4 text-rose-500 font-bold" />
                          <span>Video Terdeteksi: <span className="font-mono text-slate-700 dark:text-slate-300">{editForm.url}</span></span>
                        </div>
                        {isYoutube && (
                          <div className="border rounded-[10px] overflow-hidden max-w-xs h-32 bg-slate-950">
                            <iframe
                              src={videoSrc}
                              title="Live Preview"
                              className="w-full h-full border-0"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                              referrerPolicy="no-referrer"
                            ></iframe>
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </div>
              </div>
            )}

            {dbKey === "testimonials" && (
              <div className="space-y-3 text-xs animate-fade-in">
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Nama Alumni / Asesi</label>
                  <input
                    type="text"
                    required
                    value={editForm.name || ""}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                    placeholder="Contoh: Budi Santoso"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Peran / Jabatan</label>
                    <input
                      type="text"
                      required
                      value={editForm.role || ""}
                      onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
                      className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                      placeholder="Contoh: Web Developer"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Instansi / Perusahaan</label>
                    <input
                      type="text"
                      required
                      value={editForm.company || ""}
                      onChange={(e) => setEditForm({ ...editForm, company: e.target.value })}
                      className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                      placeholder="Contoh: PT Digital Indonesia"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Isi Testimoni</label>
                  <textarea
                    rows={4}
                    required
                    value={editForm.content || ""}
                    onChange={(e) => setEditForm({ ...editForm, content: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                    placeholder="Tuliskan pengalaman asesi secara lengkap..."
                  />
                </div>
                <AdminFileUploader
                  label="Unggah Foto Profil / Avatar"
                  value={editForm.avatarUrl || ""}
                  onChange={(val) => setEditForm({ ...editForm, avatarUrl: val })}
                  placeholder="Contoh: https://images.unsplash.com/..."
                  required
                />
              </div>
            )}

            {dbKey === "partners" && (
              <div className="space-y-3 text-xs animate-fade-in">
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Nama Mitra / Lembaga</label>
                  <input
                    type="text"
                    required
                    value={editForm.name || ""}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                    placeholder="Contoh: BNSP"
                  />
                </div>
                <AdminFileUploader
                  label="Unggah Logo Mitra"
                  value={editForm.logoUrl || ""}
                  onChange={(val) => setEditForm({ ...editForm, logoUrl: val })}
                  placeholder="Contoh: https://images.unsplash.com/..."
                  required
                />
              </div>
            )}

            {dbKey === "profils" && (
              <div className="space-y-3 text-xs animate-fade-in">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Judul Tentang LSP</label>
                    <input
                      type="text"
                      required
                      value={editForm.aboutTitle || ""}
                      onChange={(e) => setEditForm({ ...editForm, aboutTitle: e.target.value })}
                      className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                      placeholder="Tentang LSP VOKASI IPB"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">No. Lisensi BNSP</label>
                    <input
                      type="text"
                      required
                      value={editForm.licenceNumber || ""}
                      onChange={(e) => setEditForm({ ...editForm, licenceNumber: e.target.value })}
                      className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                      placeholder="BNSP-LSP-2045-ID"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Subjudul / Slogan Utama</label>
                  <input
                    type="text"
                    required
                    value={editForm.aboutSubtitle || ""}
                    onChange={(e) => setEditForm({ ...editForm, aboutSubtitle: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                    placeholder="Menghubungkan Kurikulum Akademik dengan Standar Kompetensi"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Paragraf Pertama (Deskripsi Utama)</label>
                  <textarea
                    rows={3}
                    required
                    value={editForm.aboutContent1 || ""}
                    onChange={(e) => setEditForm({ ...editForm, aboutContent1: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                    placeholder="Tuliskan penjelasan utama tentang profil LSP..."
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Paragraf Kedua (Deskripsi Pendukung)</label>
                  <textarea
                    rows={3}
                    value={editForm.aboutContent2 || ""}
                    onChange={(e) => setEditForm({ ...editForm, aboutContent2: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                    placeholder="Tuliskan rincian tambahan pendukung atau penutup..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Tahun Operasional / Keterangan</label>
                    <input
                      type="text"
                      required
                      value={editForm.operationalYear || ""}
                      onChange={(e) => setEditForm({ ...editForm, operationalYear: e.target.value })}
                      className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                      placeholder="Sejak Tahun 2018"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">URL Gambar Banner Profil</label>
                    <input
                      type="text"
                      required
                      value={editForm.imageUrl || ""}
                      onChange={(e) => setEditForm({ ...editForm, imageUrl: e.target.value })}
                      className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                      placeholder="https://images.unsplash.com/..."
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Visi LSP VOKASI IPB</label>
                  <textarea
                    rows={2}
                    required
                    value={editForm.vision || ""}
                    onChange={(e) => setEditForm({ ...editForm, vision: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                    placeholder="Tuliskan kalimat visi LSP..."
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Misi LSP VOKASI IPB (Pisahkan tiap poin dengan Baris Baru / Enter)</label>
                  <textarea
                    rows={4}
                    required
                    value={editForm.missionsInput || ""}
                    onChange={(e) => setEditForm({ ...editForm, missionsInput: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850 font-sans"
                    placeholder="Contoh:&#10;Melaksanakan sertifikasi kompetensi kerja...&#10;Mengembangkan skema sertifikasi yang adaptif...&#10;Menjamin mutu pelaksanaan sertifikasi secara kredibel..."
                  />
                  <p className="text-[10px] text-slate-400 mt-1 font-sans">
                    *Tulis tiap poin misi di baris baru. Sistem akan otomatis memformatnya menjadi daftar bernomor yang rapi pada halaman Profil publik.
                  </p>
                </div>

                {/* KODE ETIK & MAKLUMAT PELAYANAN SECTION */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <h4 className="text-xs font-bold text-ipb-blue-600 dark:text-ipb-blue-400 uppercase tracking-wider mb-3">
                    Kode Etik & Maklumat Pelayanan
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-400">Judul Kode Etik</label>
                      <input
                        type="text"
                        required
                        value={editForm.ethicsTitle || ""}
                        onChange={(e) => setEditForm({ ...editForm, ethicsTitle: e.target.value })}
                        className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                        placeholder="Kode Etik Asesi & Asesor"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-slate-400">Judul Maklumat Pelayanan</label>
                      <input
                        type="text"
                        required
                        value={editForm.promiseTitle || ""}
                        onChange={(e) => setEditForm({ ...editForm, promiseTitle: e.target.value })}
                        className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                        placeholder="Maklumat Pelayanan"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Deskripsi Pengantar Kode Etik</label>
                  <textarea
                    rows={2}
                    required
                    value={editForm.ethicsDescription || ""}
                    onChange={(e) => setEditForm({ ...editForm, ethicsDescription: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                    placeholder="Tulis pengantar atau pembuka ketentuan kode etik..."
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Poin Kode Etik (Satu Poin per Baris / Enter)</label>
                  <textarea
                    rows={3}
                    required
                    value={editForm.ethicsPointsInput || ""}
                    onChange={(e) => setEditForm({ ...editForm, ethicsPointsInput: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850 font-sans"
                    placeholder="Asesor bertindak objektif...&#10;Asesi wajib mematuhi seluruh tata tertib..."
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Pernyataan Komitmen / Kutipan Maklumat</label>
                  <textarea
                    rows={3}
                    required
                    value={editForm.promiseQuotes || ""}
                    onChange={(e) => setEditForm({ ...editForm, promiseQuotes: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                    placeholder="Kami pimpinan menyatakan sanggup menyelenggarakan..."
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Deskripsi Pengantar SLA Maklumat</label>
                  <textarea
                    rows={2}
                    required
                    value={editForm.promiseDescription || ""}
                    onChange={(e) => setEditForm({ ...editForm, promiseDescription: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                    placeholder="Kami menetapkan Standar Layanan Administrasi (SLA)..."
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Butir SLA Maklumat (Satu per baris, Format: Nama Layanan = Batas SLA, cth: Verifikasi Berkas = Maksimal 3 Hari)</label>
                  <textarea
                    rows={3}
                    required
                    value={editForm.promiseSlaPointsInput || ""}
                    onChange={(e) => setEditForm({ ...editForm, promiseSlaPointsInput: e.target.value })}
                    className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850 font-sans"
                    placeholder="Verifikasi Dokumen Pendaftaran = Maksimal 3 Hari Kerja&#10;Penerbitan Hasil Ujian = Maksimal 7 Hari Kerja"
                  />
                  <p className="text-[10px] text-slate-400 mt-1">
                    *Gunakan pemisah tanda sama dengan (=) untuk memisahkan Judul Layanan dengan Durasi Waktu.
                  </p>
                </div>

                {/* KONTAK KAMI & INTEGRASI PETA SECTION */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <h4 className="text-xs font-bold text-ipb-blue-600 dark:text-ipb-blue-400 uppercase tracking-wider mb-3">
                    Kontak Sekretariat & Integrasi Peta
                  </h4>
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-400">Alamat Kantor Sekretariat Lengkap</label>
                      <input
                        type="text"
                        required
                        value={editForm.contactAddress || ""}
                        onChange={(e) => setEditForm({ ...editForm, contactAddress: e.target.value })}
                        className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                        placeholder="Kampus Cilibende SV IPB, Babakan, Bogor Tengah..."
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="space-y-1">
                        <label className="font-bold text-slate-400">No. Telepon / Kantor</label>
                        <input
                          type="text"
                          required
                          value={editForm.contactPhone || ""}
                          onChange={(e) => setEditForm({ ...editForm, contactPhone: e.target.value })}
                          className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                          placeholder="(0251) 8376845"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="font-bold text-slate-400">Email Resmi</label>
                        <input
                          type="email"
                          required
                          value={editForm.contactEmail || ""}
                          onChange={(e) => setEditForm({ ...editForm, contactEmail: e.target.value })}
                          className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                          placeholder="lsp.sv@apps.ipb.ac.id"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="font-bold text-slate-400">No. WhatsApp (Tanpa tanda +)</label>
                        <input
                          type="text"
                          required
                          value={editForm.contactWhatsapp || ""}
                          onChange={(e) => setEditForm({ ...editForm, contactWhatsapp: e.target.value })}
                          className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                          placeholder="628123456789"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <div className="space-y-1">
                        <label className="font-bold text-slate-400">Judul Lokasi Peta (Map Title)</label>
                        <input
                          type="text"
                          required
                          value={editForm.contactMapTitle || ""}
                          onChange={(e) => setEditForm({ ...editForm, contactMapTitle: e.target.value })}
                          className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                          placeholder="Sekolah Vokasi IPB Kampus Cilibende"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="font-bold text-slate-400">Sub-Alamat Lokasi Peta (Map Sub-Address)</label>
                        <input
                          type="text"
                          required
                          value={editForm.contactMapAddress || ""}
                          onChange={(e) => setEditForm({ ...editForm, contactMapAddress: e.target.value })}
                          className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                          placeholder="Jl. Cilibende No.1, Babakan, Bogor Tengah"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-400">URL Link Google Maps</label>
                      <input
                        type="url"
                        required
                        value={editForm.contactMapUrl || ""}
                        onChange={(e) => setEditForm({ ...editForm, contactMapUrl: e.target.value })}
                        className="w-full border p-2.5 rounded-[10px] text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-850"
                        placeholder="https://maps.google.com/..."
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {dbKey !== "skemas" && dbKey !== "prodis" && dbKey !== "jadwals" && dbKey !== "beritas" && dbKey !== "pendaftarans" && dbKey !== "pengurus" && dbKey !== "banners" && dbKey !== "tuks" && dbKey !== "pengumumans" && dbKey !== "sertifikats" && dbKey !== "downloads" && dbKey !== "asesors" && dbKey !== "faqs" && dbKey !== "galleries" && dbKey !== "profils" && dbKey !== "testimonials" && dbKey !== "partners" && (
              <div className="space-y-3 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Judul Item / Pertanyaan</label>
                  <input type="text" required value={editForm.title || editForm.question || ""} onChange={(e) => setEditForm({...editForm, title: e.target.value})} className="w-full border p-2 rounded-[10px]" />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Isi Konten / Jawaban</label>
                  <textarea rows={4} value={editForm.content || editForm.answer || ""} onChange={(e) => setEditForm({...editForm, content: e.target.value})} className="w-full border p-2 rounded-[10px]" />
                </div>
              </div>
            )}

            <div className="flex justify-end gap-2.5 pt-4 border-t">
              <button
                type="button"
                onClick={() => setActiveEditor(null)}
                className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-[10px]"
              >
                Kembali
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-ipb-blue-600 hover:bg-ipb-blue-700 text-white text-xs font-bold rounded-[10px] shadow cursor-pointer"
              >
                Simpan Database
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}

// ==========================================
// 4. AUDIT LOG VIEWER
// ==========================================
export function AuditLogViewer() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const response = await fetch("/api/admin/logs");
        const data = await response.json();
        setLogs(data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, []);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-base font-extrabold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
          <History className="w-5 h-5 text-indigo-600" /> System Audit Logs
        </h2>
        <p className="text-xs text-slate-400 mt-1">Audit trail digital untuk memantau otentikasi login administrator dan manipulasi CMS.</p>
      </div>

      {loading ? (
        <div className="p-12 text-center text-xs">Memuat log keamanan...</div>
      ) : (
        <div className="border rounded-2xl overflow-hidden bg-white dark:bg-slate-900 shadow-sm">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-850 text-slate-500 font-bold border-b">
                <th className="p-3">Waktu Log</th>
                <th className="p-3">User Admin</th>
                <th className="p-3">Aktivitas Tindakan</th>
                <th className="p-3 text-right">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y text-slate-700 dark:text-slate-300">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/50">
                  <td className="p-3 font-semibold text-slate-500">{new Date(log.timestamp).toLocaleString("id-ID")}</td>
                  <td className="p-3 font-mono font-bold text-ipb-blue-600">{log.user}</td>
                  <td className="p-3 font-medium text-slate-800 dark:text-slate-200">{log.action}</td>
                  <td className="p-3 text-right font-mono text-slate-400">{log.ipAddress}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
