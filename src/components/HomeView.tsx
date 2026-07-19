import { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Calendar,
  Users,
  Award,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Clock,
  FileText,
  Eye
} from "lucide-react";
import { Banner, Statistics, Skema, Jadwal, Testimonial, Partner } from "../types";

interface HomeViewProps {
  banners: Banner[];
  stats: Statistics;
  skemas: Skema[];
  jadwals: Jadwal[];
  testimonials: Testimonial[];
  partners: Partner[];
  onNavigate: (page: string) => void;
  onSelectSkema: (skema: Skema) => void;
}

export default function HomeView({
  banners,
  stats,
  skemas,
  jadwals,
  testimonials,
  partners,
  onNavigate,
  onSelectSkema
}: HomeViewProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto scroll banners
  useEffect(() => {
    if (banners.length === 0) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [banners]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  const popularSkemas = skemas.slice(0, 3);
  const nextJadwals = jadwals.slice(0, 3);

  return (
    <div id="home-view" className="pb-16">
      
      {/* 1. HERO SLIDER */}
      <section id="hero-section" className="relative h-[48vh] sm:h-[55vh] lg:h-[62vh] xl:h-[65vh] w-full overflow-hidden bg-slate-950">
        {banners.length > 0 ? (
          banners.map((banner, idx) => (
            <div
              key={banner.id}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              {/* Image with Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/60 to-transparent z-10"></div>
              <img
                src={banner.imageUrl}
                alt={banner.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center scale-100 transition-transform duration-10000"
              />

              {/* Content Container */}
              <div className="absolute inset-0 z-20 flex items-center">
                <div className="custom-container flex items-center justify-between gap-8">
                  <div className="max-w-[580px] text-left space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-ipb-blue-500/25 rounded-full border border-ipb-blue-400/30">
                      <span className="flex h-2 w-2 rounded-full bg-ipb-blue-500 animate-pulse shrink-0"></span>
                      <span className="text-ipb-blue-100 text-[10px] font-bold tracking-widest uppercase">Lisensi BNSP Terakreditasi</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[48px] xl:text-[52px] font-extrabold text-white tracking-tight leading-[1.1] font-sans">
                      {banner.title.includes(",") ? (
                        <>
                          {banner.title.split(",")[0]}, <br/>
                          <span className="text-ipb-blue-400">{banner.title.split(",").slice(1).join(",")}</span>
                        </>
                      ) : (
                        banner.title
                      )}
                    </h2>
                    <p className="text-xs sm:text-sm md:text-base text-white/90 leading-relaxed max-w-[500px] line-clamp-2">
                      {banner.subtitle}
                    </p>
                    <div className="flex flex-wrap gap-3 pt-1">
                      <button
                        onClick={() => onNavigate(banner.ctaLink)}
                        className="px-5 py-2.5 bg-ipb-blue-600 hover:bg-ipb-blue-750 text-white font-bold text-xs rounded-xl shadow-lg shadow-ipb-blue-900/20 hover:scale-[1.02] transition-all cursor-pointer min-h-[44px]"
                      >
                        {banner.ctaText}
                      </button>
                      <button
                        onClick={() => onNavigate("sertifikasi")}
                        className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-xl backdrop-blur-md border border-white/20 hover:scale-[1.02] transition-all cursor-pointer min-h-[44px]"
                      >
                        Lihat Skema
                      </button>
                    </div>
                  </div>

                  {/* Floating Glassmorphism Cards Mockup */}
                  <div className="hidden lg:flex w-2/5 justify-end">
                    <div className="relative">
                      <div className="w-52 h-52 bg-slate-100/10 rounded-3xl border border-white/10 backdrop-blur-sm rotate-3 flex items-center justify-center shadow-2xl">
                        <div className="w-44 h-44 bg-slate-100/25 rounded-2xl border border-white/20 -rotate-6 overflow-hidden backdrop-blur-md">
                          <div className="p-4 flex flex-col gap-2">
                            <div className="h-3.5 w-16 bg-ipb-blue-500/30 rounded animate-pulse"></div>
                            <div className="h-2 w-full bg-white/30 rounded"></div>
                            <div className="h-2 w-full bg-white/20 rounded"></div>
                            <div className="h-2 w-2/3 bg-white/20 rounded"></div>
                            <div className="mt-4 grid grid-cols-2 gap-2">
                              <div className="h-10 bg-white/10 rounded border border-white/10 flex flex-col justify-center px-2">
                                <span className="text-[6px] text-white/50 block font-bold tracking-wider">STATUS</span>
                                <span className="text-[8px] text-ipb-blue-400 font-extrabold uppercase mt-0.5">TERBIT</span>
                              </div>
                              <div className="h-10 bg-white/10 rounded border border-white/10 flex flex-col justify-center px-2">
                                <span className="text-[6px] text-white/50 block font-bold tracking-wider">VALIDASI</span>
                                <span className="text-[8px] text-white font-extrabold uppercase mt-0.5">100% BNSP</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="flex items-center justify-center h-full text-white">Loading banners...</div>
        )}

        {/* Sliders Controls */}
        {banners.length > 1 && (
          <>
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 flex items-center justify-center bg-black/30 hover:bg-black/50 text-white rounded-full transition-colors backdrop-blur-sm cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 flex items-center justify-center bg-black/30 hover:bg-black/50 text-white rounded-full transition-colors backdrop-blur-sm cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Carousel Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {banners.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                idx === currentSlide ? "bg-ipb-blue-500 w-6" : "bg-white/40"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 2. STATS COUNTER */}
      <section id="stats-section" className="custom-container -mt-10 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="flex items-center gap-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:border-ipb-blue-500/30 hover:shadow-md transition-all duration-300">
            <div className="p-3.5 bg-ipb-blue-50 dark:bg-slate-800 rounded-2xl text-ipb-blue-600 dark:text-ipb-blue-400">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-2xl font-extrabold text-slate-950 dark:text-white leading-tight">
                {stats.asesiCount ?? 0}
              </h4>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Total Pendaftar</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:border-ipb-blue-500/30 hover:shadow-md transition-all duration-300">
            <div className="p-3.5 bg-ipb-blue-50 dark:bg-slate-800 rounded-2xl text-ipb-blue-600 dark:text-ipb-blue-400">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-2xl font-extrabold text-slate-950 dark:text-white leading-tight">
                {stats.sertifikatCount ?? 0}
              </h4>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Sertifikat Terbit</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:border-ipb-blue-500/30 hover:shadow-md transition-all duration-300">
            <div className="p-3.5 bg-ipb-blue-50 dark:bg-slate-800 rounded-2xl text-ipb-blue-600 dark:text-ipb-blue-400">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-2xl font-extrabold text-slate-950 dark:text-white leading-tight">
                {stats.lulusCount ?? 0}
              </h4>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Asesi Lulus</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:border-ipb-blue-500/30 hover:shadow-md transition-all duration-300">
            <div className="p-3.5 bg-ipb-blue-50 dark:bg-slate-800 rounded-2xl text-ipb-blue-600 dark:text-ipb-blue-400">
              <Eye className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-2xl font-extrabold text-slate-950 dark:text-white leading-tight">
                {stats.visitors ?? 0}
              </h4>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Pengunjung Portal</p>
            </div>
          </div>

        </div>
      </section>

      {/* 3. TENTANG LSP SECTION */}
      <section id="about-intro" className="custom-container py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-ipb-blue-600 to-ipb-blue-400 rounded-3xl opacity-10 blur-xl group-hover:opacity-20 transition-all"></div>
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop"
              alt="Sekolah Vokasi IPB"
              referrerPolicy="no-referrer"
              className="w-full h-[400px] object-cover rounded-3xl shadow-xl border border-slate-100 dark:border-slate-850"
            />
            <div className="absolute -bottom-6 -right-6 bg-white dark:bg-slate-900 p-6 shadow-xl rounded-2xl border border-slate-100 dark:border-slate-800 hidden md:flex items-center gap-4 max-w-sm">
              <div className="p-3 bg-ipb-blue-50 dark:bg-slate-800 rounded-xl text-ipb-blue-600 dark:text-ipb-blue-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h5 className="text-sm font-extrabold text-slate-950 dark:text-white">Akreditasi Unggul</h5>
                <p className="text-xs text-slate-500 mt-0.5">Terakreditasi BNSP dengan standar kompetensi kerja nasional.</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <span className="text-xs font-extrabold text-ipb-blue-600 dark:text-ipb-blue-400 uppercase tracking-widest bg-ipb-blue-50 dark:bg-slate-850 px-3 py-1.5 rounded-md">
              Profil Singkat
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              Pintu Utama Sertifikasi Kompetensi Sekolah Vokasi IPB
            </h3>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-sm">
              LSP VOKASI IPB adalah Lembaga Sertifikasi Profesi Pihak Kesatu (LSP-P1) yang didirikan untuk melaksanakan sertifikasi kompetensi kerja bagi mahasiswa Sekolah Vokasi IPB. 
              Sebagai pintu gerbang kesiapan kerja, kami memastikan setiap lulusan memiliki kompetensi unggul yang tersertifikasi secara nasional oleh Badan Nasional Sertifikasi Profesi (BNSP).
            </p>
            <ul className="space-y-3">
              {[
                "Uji Kompetensi berbasis SKKNI dan standar industri khusus",
                "Asesor bersertifikasi nasional dari kalangan akademisi & praktisi",
                "Fasilitas Tempat Uji Kompetensi (TUK) berstandar nasional",
                "Konektivitas dan sinkronisasi data sertifikat langsung menuju BNSP"
              ].map((point, index) => (
                <li key={index} className="flex items-start gap-3 text-sm text-slate-650 dark:text-slate-350">
                  <CheckCircle2 className="w-5 h-5 text-ipb-blue-500 flex-shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <button
                onClick={() => onNavigate("profil-tentang")}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-ipb-blue-600 hover:bg-ipb-blue-700 text-white text-sm font-bold rounded-xl shadow-md cursor-pointer transition-colors min-h-[44px]"
              >
                Selengkapnya Tentang Kami
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 4. POPULAR SCHEMA SECTION */}
      <section id="popular-schemas" className="bg-slate-100/50 dark:bg-slate-950/20 py-24 border-y border-slate-100 dark:border-slate-800">
        <div className="custom-container">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="space-y-3">
              <span className="text-xs font-extrabold text-ipb-blue-600 dark:text-ipb-blue-400 uppercase tracking-widest bg-ipb-blue-50 dark:bg-slate-800 px-3 py-1.5 rounded-md">
                Skema Pilihan
              </span>
              <h3 className="text-3xl font-extrabold text-slate-950 dark:text-white tracking-tight">
                Skema Sertifikasi Terpopuler
              </h3>
              <p className="text-slate-550 dark:text-slate-400 text-sm max-w-xl">
                Beberapa skema yang paling banyak diminati oleh mahasiswa Sekolah Vokasi IPB dan profesional industri mitra.
              </p>
            </div>
            <button
              onClick={() => onNavigate("sertifikasi")}
              className="inline-flex items-center gap-1 px-4.5 py-2.5 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm font-bold rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-all cursor-pointer min-h-[44px]"
            >
              Lihat Semua Skema
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularSkemas.map((skema) => (
              <div
                key={skema.id}
                onClick={() => onSelectSkema(skema)}
                className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:border-ipb-blue-600 dark:hover:border-ipb-blue-400 hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <span className="px-3 py-1 bg-ipb-blue-50 dark:bg-slate-800 text-ipb-blue-600 dark:text-ipb-blue-400 text-xs font-bold rounded-lg uppercase">
                      {skema.type} - Level {skema.level}
                    </span>
                    <span className="text-slate-400 font-mono text-[10px] uppercase font-bold">{skema.code}</span>
                  </div>
                  <h4 className="text-lg font-bold text-slate-950 dark:text-white leading-tight mb-2 group-hover:text-ipb-blue-500">
                    {skema.title}
                  </h4>
                  <p className="text-slate-500 text-xs font-semibold mb-4">{skema.field}</p>
                  <div className="border-t border-slate-50 dark:border-slate-800/80 py-3 space-y-2">
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>Unit Kompetensi:</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">{skema.units.length} Unit</span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>TUK Lokasi:</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200 truncate max-w-[150px]">{skema.location}</span>
                    </div>
                  </div>
                </div>
                <div className="pt-4 flex items-center justify-between gap-3 border-t border-slate-50 dark:border-slate-800/80 mt-4">
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Biaya Sertifikasi</p>
                    <p className="text-base font-extrabold text-ipb-blue-600 dark:text-ipb-blue-400">
                      Rp {skema.fee.toLocaleString("id-ID")}
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectSkema(skema);
                    }}
                    className="px-4 py-2 bg-slate-50 dark:bg-slate-800 hover:bg-ipb-blue-600 hover:text-white text-slate-700 dark:text-slate-200 text-xs font-bold rounded-xl transition-all border border-slate-150 dark:border-slate-700 cursor-pointer min-h-[36px]"
                  >
                    Detail Skema
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. JADWAL TERDEKAT */}
      <section id="upcoming-schedules" className="custom-container py-[72px]">
        <div className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-xs font-extrabold text-ipb-blue-600 dark:text-ipb-blue-400 uppercase tracking-widest bg-ipb-blue-50 dark:bg-slate-800 px-3 py-1.5 rounded-md">
              Agenda Penting
            </span>
            <h3 className="text-3xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              Jadwal Sertifikasi Terdekat
            </h3>
            <p className="text-slate-550 dark:text-slate-400 text-sm">
              Persiapkan berkas persyaratan Anda dan daftarkan diri pada kuota jadwal uji kompetensi terdekat berikut.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nextJadwals.map((jadwal) => {
              const parsedDate = new Date(jadwal.date);
              const day = parsedDate.getDate();
              const month = parsedDate.toLocaleString("id-ID", { month: "short" });
              
              return (
                <div
                  key={jadwal.id}
                  className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex gap-4 hover:border-ipb-blue-500/30 hover:shadow-md transition-all duration-300"
                >
                  {/* Calendar Widget Block */}
                  <div className="flex-shrink-0 w-14 h-16 bg-ipb-blue-50 dark:bg-slate-800 rounded-2xl flex flex-col items-center justify-center border border-ipb-blue-100 dark:border-slate-700 text-ipb-blue-600 dark:text-ipb-blue-400">
                    <span className="text-lg font-black leading-none">{day}</span>
                    <span className="text-[10px] font-bold uppercase mt-1">{month}</span>
                  </div>

                  {/* Schedule Details */}
                  <div className="flex-col justify-between flex-1 min-w-0">
                    <div>
                      <h4 className="text-sm font-bold text-slate-950 dark:text-white leading-tight truncate mb-1">
                        {jadwal.skemaTitle}
                      </h4>
                      <div className="space-y-1 mt-2">
                        <p className="text-xs text-slate-500 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 flex-shrink-0" /> {jadwal.time}
                        </p>
                        <p className="text-xs text-slate-550 dark:text-slate-405 truncate">
                          TUK: <span className="font-medium text-slate-700 dark:text-slate-350">{jadwal.tukName}</span>
                        </p>
                      </div>
                    </div>
                    
                    <div className="pt-3 border-t border-slate-50 dark:border-slate-800/80 mt-3 flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-405 uppercase">
                        Kuota: <span className="text-slate-700 dark:text-slate-300">{jadwal.quota - jadwal.registered} / {jadwal.quota}</span>
                      </span>
                      <button
                        onClick={() => onNavigate("pendaftaran")}
                        className="text-xs font-bold text-ipb-blue-600 hover:text-ipb-blue-700 flex items-center gap-1 transition-colors cursor-pointer min-h-[32px]"
                      >
                        Daftar <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. PARTNER & TESTIMONIAL CAROUSEL */}
      <section id="home-partners" className="bg-slate-100/50 dark:bg-slate-950/20 py-24 border-y border-slate-100 dark:border-slate-800">
        <div className="custom-container space-y-16">
          
          {/* Testimonial Header */}
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-xs font-extrabold text-ipb-blue-600 dark:text-ipb-blue-400 uppercase tracking-widest bg-ipb-blue-50 dark:bg-slate-800 px-3 py-1.5 rounded-md">
              Kata Alumni & Asesi
            </span>
            <h3 className="text-3xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              Testimoni Sukses Sertifikasi
            </h3>
            <p className="text-slate-550 dark:text-slate-400 text-sm">
              Bagaimana sertifikasi kompetensi membantu mempercepat langkah karir mereka di dunia industri global.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((test) => (
              <div
                key={test.id}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 rounded-3xl shadow-sm flex flex-col justify-between hover:shadow-md hover:border-ipb-blue-500/20 transition-all duration-300"
              >
                <p className="text-slate-600 dark:text-slate-350 italic leading-relaxed text-sm">
                  &ldquo;{test.content}&rdquo;
                </p>
                <div className="flex items-center gap-4 mt-6">
                  <img
                    src={test.avatarUrl}
                    alt={test.name}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-full object-cover shadow-inner"
                  />
                  <div>
                    <h5 className="text-sm font-extrabold text-slate-950 dark:text-white leading-tight">{test.name}</h5>
                    <p className="text-xs text-slate-500 mt-0.5">{test.role} &bull; {test.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Partner Slider Logos */}
          <div className="pt-12 border-t border-slate-200 dark:border-slate-800/80">
            <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">
              Akreditasi & Integrasi Lembaga
            </p>
            <div className="flex flex-wrap items-center justify-center gap-12 opacity-70 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300">
              {partners.map((p) => (
                <div key={p.id} className="h-10 flex items-center justify-center">
                  <span className="text-slate-500 text-sm font-bold tracking-tight uppercase flex items-center gap-2">
                    <img src={p.logoUrl} alt={p.name} referrerPolicy="no-referrer" className="h-8 w-auto object-contain" />
                    <span>{p.name}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 7. QUICK FAQ & ACCORDION PREVIEW */}
      <section id="faq-preview" className="custom-container py-[72px]">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          <div className="space-y-4">
            <span className="text-xs font-extrabold text-ipb-blue-600 dark:text-ipb-blue-400 uppercase tracking-widest bg-ipb-blue-50 dark:bg-slate-800 px-3 py-1.5 rounded-md">
              Pertanyaan Umum
            </span>
            <h3 className="text-3xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              Butuh Informasi Lebih Lengkap?
            </h3>
            <p className="text-slate-550 dark:text-slate-405 text-sm leading-relaxed">
              Kami merangkum jawaban singkat untuk pertanyaan-pertanyaan yang paling sering ditanyakan oleh calon asesi.
            </p>
            <div className="pt-2">
              <button
                onClick={() => onNavigate("faq")}
                className="inline-flex items-center gap-1.5 px-4.5 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-100 text-xs font-bold rounded-xl transition-colors cursor-pointer min-h-[44px]"
              >
                Buka Seluruh FAQ
                <HelpCircle className="w-4 h-4 text-ipb-blue-500" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            {[
              {
                q: "Apa bedanya asesi Mahasiswa SV IPB dengan peserta Umum?",
                a: "Mahasiswa aktif Sekolah Vokasi IPB mendapatkan subsidi biaya pendaftaran dari kampus untuk memperbanyak SKPI (Surat Keterangan Pendamping Ijazah), sedangkan peserta Umum mendaftar mandiri sesuai skema standard nasional."
              },
              {
                q: "Apakah uji kompetensi dilakukan secara luring (offline)?",
                a: "Ya, uji kompetensi wajib dilaksanakan secara luring di laboratorium komputer atau TUK yang telah terverifikasi oleh LSP VOKASI IPB di bawah pengawasan ketat Asesor BNSP."
              },
              {
                q: "Berapa lama proses keluarnya sertifikat kompetensi?",
                a: "Sejak hari pelaksanaan asesmen, hasil rapat pleno diterbitkan dalam 7 hari kerja. Jika kompeten, blanko resmi dari BNSP Jakarta dicetak dan dapat diambil dalam 30-45 hari kerja."
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:border-ipb-blue-500/20 hover:shadow-md transition-all duration-300"
              >
                <h4 className="text-sm font-bold text-slate-950 dark:text-white mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-ipb-blue-500 flex-shrink-0" />
                  {item.q}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-450 leading-relaxed pl-4 font-normal">
                  {item.a}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
