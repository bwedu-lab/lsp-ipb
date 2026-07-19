import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bell, X } from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SidebarAdmin from "./components/SidebarAdmin";
import HomeView from "./components/HomeView";
import ProfilView from "./components/ProfilView";
import SertifikasiView from "./components/SertifikasiView";
import PendaftaranView from "./components/PendaftaranView";
import {
  JadwalView,
  BeritaView,
  PengumumanView,
  PengambilanView,
  VerifikasiView,
  DownloadView,
  GaleriView,
  FAQView,
  KontakView
} from "./components/OtherPublicViews";
import {
  AdminLogin,
  AdminDashboardStats,
  CMSEditor,
  AuditLogViewer
} from "./components/AdminPages";
import {
  Skema,
  Jadwal,
  Berita,
  Pengumuman,
  Sertifikat,
  DownloadDoc,
  Gallery,
  Faq,
  Profil
} from "./types";
import {
  seedBanners,
  seedStats,
  seedSkemas,
  seedJadwals,
  seedBeritas,
  seedPengumumans,
  seedSertifikats,
  seedDownloads,
  seedGalleries,
  seedFaqs,
  seedTestimonials,
  seedPartners,
  seedPengurus,
  seedAsesors,
  seedTuks,
  seedPendaftarans,
  seedProdis,
  seedProfils
} from "./mockData";

export default function App() {
  // Navigation & Theme
  const [currentPage, setCurrentPage] = useState<string>("home");
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem("lsp_dark_mode") === "true";
  });

  // Authenticated Admin State
  const [adminToken, setAdminToken] = useState<string | null>(localStorage.getItem("admin_token"));
  const [adminUser, setAdminUser] = useState<any>(null);
  const [adminSubTab, setAdminSubTab] = useState<string>("dashboard");
  const [adminSidebarCollapsed, setAdminSidebarCollapsed] = useState<boolean>(false);

  // Core Synchronized DB States (initialized with seed data for offline & local computer compatibility)
  const [skemas, setSkemas] = useState<Skema[]>(seedSkemas);
  const [jadwals, setJadwals] = useState<Jadwal[]>(seedJadwals);
  const [beritas, setBeritas] = useState<Berita[]>(seedBeritas);
  const [pengumumans, setPengumumans] = useState<Pengumuman[]>(seedPengumumans);
  const [sertifikats, setSertifikats] = useState<Sertifikat[]>(seedSertifikats);
  const [downloads, setDownloads] = useState<DownloadDoc[]>(seedDownloads);
  const [galleries, setGalleries] = useState<Gallery[]>(seedGalleries);
  const [faqs, setFaqs] = useState<Faq[]>(seedFaqs);
  
  // Extra states for home page slideshow, metrics and profiles
  const [banners, setBanners] = useState<any[]>(seedBanners);
  const [stats, setStats] = useState<any>(seedStats);
  const [testimonials, setTestimonials] = useState<any[]>(seedTestimonials);
  const [partners, setPartners] = useState<any[]>(seedPartners);
  const [pengurus, setPengurus] = useState<any[]>(seedPengurus);
  const [asesors, setAsesors] = useState<any[]>(seedAsesors);
  const [tuks, setTuks] = useState<any[]>(seedTuks);
  const [prodis, setProdis] = useState<any[]>(seedProdis);
  const [profils, setProfils] = useState<Profil[]>(seedProfils);

  // Custom Registration / Flow Interconnects
  const [preSelectedSkema, setPreSelectedSkema] = useState<Skema | null>(null);

  // Initial local stats for admin dashboard Recharts when backend is offline
  const [statsData, setStatsData] = useState<any>({
    summary: {
      visitors: 12450,
      pendaftar: seedPendaftarans.filter((p: any) => p.type === "Mahasiswa" && (p.status === "Disetujui" || p.status === "Terjadwal" || p.status === "Selesai")).length + 2400,
      mahasiswa: seedPendaftarans.filter((p: any) => p.type === "Mahasiswa" && (p.status === "Disetujui" || p.status === "Terjadwal" || p.status === "Selesai")).length + 2400,
      umum: 0,
      sertifikatTerbit: seedStats.sertifikatCount,
      lulus: seedPengumumans.filter((p: any) => p.status === "Lulus" || p.status === "Kompeten").length + 2038,
      sertifikatDiambilCount: seedSertifikats.filter((s: any) => s.status === "Sudah Diambil").length,
      sertifikatBelumDiambilCount: seedSertifikats.filter((s: any) => s.status === "Belum Diambil" || s.status === "Sudah Terbit").length,
      graduationRate: seedPendaftarans.filter((p: any) => p.status === "Selesai").length > 0
        ? ((seedPengumumans.filter((p: any) => p.status === "Lulus" || p.status === "Kompeten").length + 2038) / seedPendaftarans.filter((p: any) => p.status === "Selesai").length) * 100
        : 0,
      completedAsesiCount: seedPendaftarans.filter((p: any) => p.status === "Selesai").length,
      belumKompeten: seedPengumumans.filter((p: any) => p.status === "Belum Kompeten").length + 70,
      berita: seedBeritas.length,
      agenda: seedJadwals.length,
      asesorsCount: seedStats.asesorCount,
      tuksCount: seedTuks.length,
      baseAsesiCount: 2400,
      baseSertifikatCount: 2088,
      baseLulusCount: 2038,
      baseVisitors: 12450
    },
    registrationsByStatus: {
      Draft: seedPendaftarans.filter((p: any) => p.type === "Mahasiswa" && p.status === "Draft").length,
      "Menunggu Verifikasi": seedPendaftarans.filter((p: any) => p.type === "Mahasiswa" && p.status === "Menunggu Verifikasi").length,
      Disetujui: seedPendaftarans.filter((p: any) => p.type === "Mahasiswa" && p.status === "Disetujui").length,
      Ditolak: seedPendaftarans.filter((p: any) => p.type === "Mahasiswa" && p.status === "Ditolak").length,
      Terjadwal: seedPendaftarans.filter((p: any) => p.type === "Mahasiswa" && p.status === "Terjadwal").length,
      Selesai: seedPendaftarans.filter((p: any) => p.type === "Mahasiswa" && p.status === "Selesai").length
    },
    registrationTrend: [
      { name: "Jan", pendaftar: 210, lulus: 180 },
      { name: "Feb", pendaftar: 245, lulus: 200 },
      { name: "Mar", pendaftar: 310, lulus: 290 },
      { name: "Apr", pendaftar: 180, lulus: 160 },
      { name: "Mei", pendaftar: 420, lulus: 380 },
      { name: "Jun", pendaftar: seedPendaftarans.filter((p: any) => p.type === "Mahasiswa").length * 15, lulus: seedStats.sertifikatCount * 10 }
    ],
    typeDistribution: [
      { name: "Mahasiswa SV IPB", value: seedPendaftarans.filter((p: any) => p.type === "Mahasiswa" && (p.status === "Disetujui" || p.status === "Terjadwal" || p.status === "Selesai")).length + 2400 }
    ],
    competenceRatio: [
      { name: "Kompeten (Lulus)", value: seedPengumumans.filter((p: any) => p.status === "Lulus" || p.status === "Kompeten").length + 2035 },
      { name: "Belum Kompeten", value: seedPengumumans.filter((p: any) => p.status === "Belum Kompeten").length + 70 },
      { name: "Menunggu", value: seedPengumumans.filter((p: any) => p.status === "Menunggu").length + 42 }
    ]
  });

  // Admin Toast Notification System for New Registrations
  const [toasts, setToasts] = useState<{ id: string; name: string; skemaTitle: string; timestamp: string }[]>([]);
  const seenRegIdsRef = useRef<Set<string>>(new Set());

  const addToast = (name: string, skemaTitle: string) => {
    const id = "toast-" + Date.now() + Math.random().toString(36).substr(2, 5);
    setToasts((prev) => [
      ...prev,
      {
        id,
        name,
        skemaTitle,
        timestamp: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
      }
    ]);
    // Auto-dismiss after 8 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 8000);
  };

  const checkNewRegistrations = async (isFirstLoad: boolean = false) => {
    let list: any[] = [];
    try {
      const response = await fetch("/api/pendaftaran");
      if (response.ok) {
        list = await response.json();
      } else {
        throw new Error("Offline");
      }
    } catch (err) {
      try {
        const stored = localStorage.getItem("lsp_cms_pendaftarans");
        list = stored ? JSON.parse(stored) : [];
      } catch (e) {}
    }

    if (list.length > 0) {
      if (seenRegIdsRef.current.size === 0 || isFirstLoad) {
        seenRegIdsRef.current = new Set(list.map((r) => r.id));
      } else {
        const newItems = list.filter((r) => !seenRegIdsRef.current.has(r.id));
        if (newItems.length > 0) {
          newItems.forEach((r) => seenRegIdsRef.current.add(r.id));
          // Trigger toast for each new applicant!
          newItems.forEach((r) => {
            addToast(r.name, r.skemaTitle);
          });
          // Reload dashboard metrics to reflect new data
          loadAllData();
        }
      }
    }
  };

  // Run poller when admin is authenticated to detect new registrations
  useEffect(() => {
    if (adminToken) {
      checkNewRegistrations(true);
      const interval = setInterval(() => {
        checkNewRegistrations(false);
      }, 10000); // Poll every 10 seconds

      return () => clearInterval(interval);
    } else {
      seenRegIdsRef.current.clear();
    }
  }, [adminToken]);

  // Load Data on Mount & Page Switches
  const loadAllData = async () => {
    try {
      const response = await fetch("/api/public/data");
      if (response.ok) {
        const data = await response.json();
        
        setBanners(data.banners || []);
        setStats(data.stats || { skemaCount: 0, asesorCount: 0, asesiCount: 0, sertifikatCount: 0 });
        setSkemas(data.skemas || []);
        setJadwals(data.jadwals || []);
        setBeritas(data.beritas || []);
        setPengumumans(data.pengumumans || []);
        setSertifikats(data.sertifikats || []);
        setDownloads(data.downloads || []);
        setGalleries(data.galleries || []);
        setFaqs(data.faqs || []);
        setTestimonials(data.testimonials || []);
        setPartners(data.partners || []);
        setPengurus(data.pengurus || []);
        setAsesors(data.asesors || []);
        setTuks(data.tuks || []);
        setProdis(data.prodis || []);
        setProfils(data.profils || []);
        
        // Save to localStorage for robust offline local fallback
        localStorage.setItem("lsp_public_data", JSON.stringify(data));
      } else {
        throw new Error("Failed to fetch public data");
      }
    } catch (err) {
      console.warn("Menggunakan data lokal untuk halaman publik (Offline Mode).");
      try {
        const cached = localStorage.getItem("lsp_public_data");
        if (cached) {
          const data = JSON.parse(cached);
          setBanners(data.banners || seedBanners);
          setStats(data.stats || seedStats);
          setSkemas(data.skemas || seedSkemas);
          setJadwals(data.jadwals || seedJadwals);
          setBeritas(data.beritas || seedBeritas);
          setPengumumans(data.pengumumans || seedPengumumans);
          setSertifikats(data.sertifikats || seedSertifikats);
          setDownloads(data.downloads || seedDownloads);
          setGalleries(data.galleries || seedGalleries);
          setFaqs(data.faqs || seedFaqs);
          setTestimonials(data.testimonials || seedTestimonials);
          setPartners(data.partners || seedPartners);
          setPengurus(data.pengurus || seedPengurus);
          setAsesors(data.asesors || seedAsesors);
          setTuks(data.tuks || seedTuks);
          setProdis(data.prodis || seedProdis);
          setProfils(data.profils || seedProfils);
        }
      } catch (e) {}
    }

    // Load admin stats
    try {
      const statsRes = await fetch("/api/admin/stats");
      if (statsRes.ok) {
        const statsJson = await statsRes.json();
        setStatsData(statsJson);
        localStorage.setItem("lsp_admin_stats", JSON.stringify(statsJson));
      } else {
        throw new Error("Failed to fetch admin stats");
      }
    } catch (err) {
      console.warn("Menggunakan statistik lokal (Offline/Local Computer Mode).");
      try {
        const cachedStats = localStorage.getItem("lsp_admin_stats");
        if (cachedStats) {
          setStatsData(JSON.parse(cachedStats));
        }
      } catch (e) {}
    }
  };

  useEffect(() => {
    loadAllData();
  }, [currentPage]);

  // Handle Dark Mode toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("lsp_dark_mode", "true");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("lsp_dark_mode", "false");
    }
  }, [darkMode]);

  // Navigate to top on page transition
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  // Action: Select Skema for Direct Registration
  const handleSelectSkemaForRegistration = (skema: Skema) => {
    setPreSelectedSkema(skema);
    setCurrentPage("pendaftaran");
  };

  // Action: Select Skema for Detail View in Certification Page
  const handleSelectSkemaForDetail = (skema: Skema) => {
    setPreSelectedSkema(skema);
    setCurrentPage("sertifikasi");
  };

  // Safe navigation helper that resets external preselected states on general menu/link clicks
  const handleNavigate = (page: string) => {
    setPreSelectedSkema(null);
    setCurrentPage(page);
  };

  // Action: Submit Application Form
  const handleSubmitRegistration = async (payload: any) => {
    try {
      const response = await fetch("/api/pendaftaran", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (response.status === 400) {
        const data = await response.json();
        return data;
      }
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          loadAllData();
        }
        return data;
      }
      throw new Error("API Offline");
    } catch (err) {
      console.warn("Menyimpan pendaftaran baru ke penyimpanan lokal (Offline Mode).");
      try {
        const stored = localStorage.getItem("lsp_cms_pendaftarans");
        const list = stored ? JSON.parse(stored) : [...seedPendaftarans];
        const newId = "reg-" + Date.now();
        const newReg = {
          ...payload,
          id: newId,
          status: payload.status || "Menunggu Verifikasi",
          createdAt: new Date().toISOString()
        };
        list.unshift(newReg);
        localStorage.setItem("lsp_cms_pendaftarans", JSON.stringify(list));
        
        // Also update local stats
        const updatedStats = { ...stats };
        updatedStats.asesiCount = (updatedStats.asesiCount || 0) + 1;
        setStats(updatedStats);
        
        return { success: true, registration: newReg };
      } catch (e) {
        return { success: false };
      }
    }
  };

  // Action: Authenticate Verification Certificate
  const handleVerifyCert = async (no: string) => {
    try {
      const res = await fetch(`/api/verifikasi/${encodeURIComponent(no)}`);
      if (res.ok) {
        const data = await res.json();
        return data;
      }
      throw new Error("API Offline");
    } catch (err) {
      console.warn("Verifikasi sertifikat menggunakan pencarian lokal (Offline Mode).");
      const cert = sertifikats.find(
        (c: any) => c.certNumber.toLowerCase() === no.toLowerCase() || c.id === no
      );
      if (cert) {
        return { success: true, cert };
      } else {
        return { success: false, message: "Sertifikat tidak ditemukan atau tidak valid." };
      }
    }
  };

  // Action: Login Admin Success callback
  const handleLoginSuccess = (token: string, user: any) => {
    localStorage.setItem("admin_token", token);
    setAdminToken(token);
    setAdminUser(user);
    setAdminSubTab("dashboard");
  };

  // Action: Logout Admin
  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    setAdminToken(null);
    setAdminUser(null);
    setCurrentPage("home");
  };

  return (
    <div id="app-root" className="min-h-[90vh] bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col font-sans selection:bg-ipb-blue-600 selection:text-white">
      
      {/* If current page is NOT admin panel, render the Public Header & Navigation */}
      {currentPage !== "admin" ? (
        <>
          <Header
            activePage={currentPage}
            setActivePage={handleNavigate}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            onSearchOpen={() => alert("Silakan gunakan kolom cari di halaman Skema Sertifikasi.")}
            onLoginClick={() => setCurrentPage("admin")}
            isAdmin={adminToken !== null}
            onLogout={handleLogout}
          />

          <main id="public-main-content" className="flex-grow pt-[72px] pb-16 min-h-[90vh]">
            {currentPage === "home" ? (
              <HomeView
                banners={banners}
                stats={stats}
                skemas={skemas}
                jadwals={jadwals}
                testimonials={testimonials}
                partners={partners}
                onNavigate={setCurrentPage}
                onSelectSkema={handleSelectSkemaForDetail}
              />
            ) : (
              <div className="custom-container py-12">
                {currentPage.startsWith("profil") && (
                  <ProfilView
                    activeSection={currentPage}
                    pengurus={pengurus}
                    asesors={asesors}
                    tuks={tuks}
                    profil={profils[0]}
                  />
                )}

                {currentPage === "sertifikasi" && (
                  <SertifikasiView
                    skemas={skemas}
                    onSelectSkemaForRegistration={handleSelectSkemaForRegistration}
                    preSelectedSkema={preSelectedSkema}
                  />
                )}

                {currentPage === "pendaftaran" && (
                  <PendaftaranView
                    skemas={skemas}
                    selectedSkema={preSelectedSkema}
                    onSubmitRegistration={handleSubmitRegistration}
                    onNavigateToHome={() => setCurrentPage("home")}
                  />
                )}

                {currentPage === "jadwal" && <JadwalView jadwals={jadwals} />}

                {currentPage === "berita" && <BeritaView beritas={beritas} />}

                {currentPage === "pengumuman" && <PengumumanView pengumumans={pengumumans} />}

                {currentPage === "pengambilan" && <PengambilanView sertifikats={sertifikats} />}

                {currentPage === "verifikasi" && <VerifikasiView onVerifyCert={handleVerifyCert} />}

                {currentPage === "download" && <DownloadDocView downloads={downloads} />}

                {currentPage === "galeri" && <GaleriView galleries={galleries} />}

                {currentPage === "faq" && <FAQView faqs={faqs} />}

                {currentPage === "kontak" && <KontakView profil={profils.length > 0 ? profils[0] : null} />}
              </div>
            )}
          </main>

          <Footer setActivePage={handleNavigate} />
        </>
      ) : (
        /* If page is ADMIN CMS Panel */
        <div id="admin-workspace" className="min-h-[90vh] flex flex-col">
          {!adminToken ? (
            /* Render secure split-screen login card */
            <AdminLogin onLoginSuccess={handleLoginSuccess} />
          ) : (
            /* Render professional side-by-side management panels */
            <div className="flex-grow flex flex-col md:flex-row">
              <SidebarAdmin
                activeTab={adminSubTab}
                setActiveTab={setAdminSubTab}
                collapsed={adminSidebarCollapsed}
                setCollapsed={setAdminSidebarCollapsed}
                onLogout={handleLogout}
              />

              {/* Core Workspace Canvas */}
              <div id="admin-panel-body" className="flex-1 bg-slate-100 dark:bg-slate-950 p-6 md:p-10 overflow-y-auto space-y-6">
                
                {/* Admin Top Status Bar */}
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-white dark:bg-slate-900 border px-6 py-4 rounded-3xl shadow-sm">
                  <div>
                    <h1 className="text-lg font-black text-slate-900 dark:text-white font-sans">CMS Administrasi LSP</h1>
                    <p className="text-xs text-slate-400 mt-0.5">Sesi Masuk Berfungsi: <strong className="text-ipb-blue-600">Administrator Utama</strong></p>
                  </div>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className="px-3 py-1.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs font-bold border cursor-pointer"
                  >
                    Mode {darkMode ? "Terang ☀️" : "Gelap 🌙"}
                  </button>
                </div>

                {/* Sub-Tab Routing */}
                {adminSubTab === "dashboard" && (
                  <AdminDashboardStats 
                    statsData={statsData} 
                    onNavigateTab={setAdminSubTab} 
                    onRefreshData={loadAllData}
                  />
                )}

                {adminSubTab === "profils" && (
                  <CMSEditor
                    routePath="profils"
                    dbKey="profils"
                    label="Kelola Teks Profil, Tentang LSP & Visi Misi"
                    onRefreshData={loadAllData}
                  />
                )}

                {adminSubTab === "banners" && (
                  <CMSEditor
                    routePath="banners"
                    dbKey="banners"
                    label="Kelola Slider Banner Beranda"
                    onRefreshData={loadAllData}
                  />
                )}

                {adminSubTab === "skemas" && (
                  <CMSEditor
                    routePath="skemas"
                    dbKey="skemas"
                    label="Daftar Skema Kompetensi"
                    onRefreshData={loadAllData}
                  />
                )}

                {adminSubTab === "prodis" && (
                  <CMSEditor
                    routePath="prodis"
                    dbKey="prodis"
                    label="Kelola Program Studi"
                    onRefreshData={loadAllData}
                  />
                )}

                {adminSubTab === "jadwals" && (
                  <CMSEditor
                    routePath="jadwals"
                    dbKey="jadwals"
                    label="Agenda Penjadwalan Uji"
                    onRefreshData={loadAllData}
                  />
                )}

                {adminSubTab === "beritas" && (
                  <CMSEditor
                    routePath="beritas"
                    dbKey="beritas"
                    label="Kelola Berita & Edukasi"
                    onRefreshData={loadAllData}
                  />
                )}

                {adminSubTab === "pendaftarans" && (
                  <CMSEditor
                    routePath="pendaftarans"
                    dbKey="pendaftarans"
                    label="Verifikasi Dokumen Pendaftar Asesi"
                    onRefreshData={loadAllData}
                  />
                )}

                {adminSubTab === "pengurus" && (
                  <CMSEditor
                    routePath="pengurus"
                    dbKey="pengurus"
                    label="Kelola Struktur Kepengurusan"
                    onRefreshData={loadAllData}
                  />
                )}

                {adminSubTab === "pengumumans" && (
                  <CMSEditor
                    routePath="pengumumans"
                    dbKey="pengumumans"
                    label="Kelola Pengumuman Kelulusan"
                    onRefreshData={loadAllData}
                  />
                )}

                {adminSubTab === "sertifikats" && (
                  <CMSEditor
                    routePath="sertifikats"
                    dbKey="sertifikats"
                    label="Kelola Pengambilan Sertifikat"
                    onRefreshData={loadAllData}
                  />
                )}

                {adminSubTab === "downloads" && (
                  <CMSEditor
                    routePath="downloads"
                    dbKey="downloads"
                    label="Kelola Unduhan Dokumen Resmi"
                    onRefreshData={loadAllData}
                  />
                )}

                {adminSubTab === "faqs" && (
                  <CMSEditor
                    routePath="faqs"
                    dbKey="faqs"
                    label="Kelola Pertanyaan FAQ Layanan"
                    onRefreshData={loadAllData}
                  />
                )}

                {adminSubTab === "galleries" && (
                  <CMSEditor
                    routePath="galleries"
                    dbKey="galleries"
                    label="Kelola Galeri Media Foto/Video"
                    onRefreshData={loadAllData}
                  />
                )}

                {adminSubTab === "tuks" && (
                  <CMSEditor
                    routePath="tuks"
                    dbKey="tuks"
                    label="Kelola Tempat Uji Kompetensi (TUK)"
                    onRefreshData={loadAllData}
                  />
                )}

                {adminSubTab === "asesors" && (
                  <CMSEditor
                    routePath="asesors"
                    dbKey="asesors"
                    label="Kelola Roster Asesor Kompetensi"
                    onRefreshData={loadAllData}
                  />
                )}

                {adminSubTab === "testimonials" && (
                  <CMSEditor
                    routePath="testimonials"
                    dbKey="testimonials"
                    label="Kelola Kata Alumni & Asesi (Testimoni)"
                    onRefreshData={loadAllData}
                  />
                )}

                {adminSubTab === "partners" && (
                  <CMSEditor
                    routePath="partners"
                    dbKey="partners"
                    label="Kelola Akreditasi & Integrasi Lembaga (Mitra)"
                    onRefreshData={loadAllData}
                  />
                )}

                {adminSubTab === "logs" && <AuditLogViewer />}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Real-time Toast Notifications for Admin */}
      {adminToken && (
        <div className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
          <AnimatePresence>
            {toasts.map((t) => (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: 50, scale: 0.9, x: 50 }}
                animate={{ opacity: 1, y: 0, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.85, x: 100, transition: { duration: 0.2 } }}
                className="pointer-events-auto w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-emerald-500/30 dark:border-emerald-500/20 shadow-2xl rounded-2xl p-4 flex items-start gap-3.5"
              >
                <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 rounded-xl relative">
                  <Bell className="w-5 h-5 animate-pulse" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white dark:ring-slate-900" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">
                      Asesi Baru Terdaftar!
                    </h4>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {t.timestamp}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-1">
                    {t.name}
                  </p>
                  <p className="text-[11px] text-slate-400 leading-relaxed mt-0.5">
                    Mendaftar pada skema: <span className="text-ipb-blue-600 dark:text-ipb-blue-400 font-bold">{t.skemaTitle}</span>
                  </p>
                  <div className="mt-2.5 flex items-center justify-between">
                    <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md uppercase tracking-wide">
                      Perlu Verifikasi
                    </span>
                    <button
                      onClick={() => {
                        setAdminSubTab("pendaftarans");
                        setToasts((prev) => prev.filter((item) => item.id !== t.id));
                      }}
                      className="text-[11px] font-black text-ipb-blue-600 dark:text-ipb-blue-400 hover:underline cursor-pointer"
                    >
                      Buka Berkas &rarr;
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setToasts((prev) => prev.filter((item) => item.id !== t.id))}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer p-0.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

    </div>
  );
}

// Inline wrapper to safely inject state counters inside the Download Document tab
function DownloadDocView({ downloads }: { downloads: DownloadDoc[] }) {
  return <DownloadView docs={downloads} />;
}
