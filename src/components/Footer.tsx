import { Phone, Mail, MapPin, Globe, ShieldCheck } from "lucide-react";

interface FooterProps {
  setActivePage: (page: string) => void;
}

export default function Footer({ setActivePage }: FooterProps) {
  const navigateTo = (page: string) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="main-footer" className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-slate-900">
      <div className="custom-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand/About */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-ipb-blue-600 rounded-xl flex items-center justify-center text-white font-black text-sm shrink-0 shadow-md shadow-ipb-blue-600/10">
                IPB
              </div>
              <div>
                <h3 className="text-white text-base font-bold leading-tight tracking-tight">LSP VOKASI IPB</h3>
                <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest mt-0.5">Institut Pertanian Bogor</p>
              </div>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed mt-2">
              Lembaga Sertifikasi Profesi Pihak Pertama (LSP-P1) VOKASI IPB berlisensi BNSP. Berkomitmen menghasilkan asesi terampil dan kompeten yang diakui oleh dunia usaha dan industri.
            </p>
            <div className="flex items-center gap-3 mt-4 bg-slate-900/50 p-3.5 rounded-2xl border border-slate-900">
              <ShieldCheck className="w-7 h-7 text-sv-green-500 flex-shrink-0" />
              <div>
                <h4 className="text-xs text-slate-350 font-bold leading-tight">Berlisensi BNSP</h4>
                <p className="text-[9px] text-slate-500 font-mono mt-0.5">Lic. BNSP-LSP-2045-ID</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white text-xs font-bold uppercase tracking-widest">Navigasi Utama</h3>
            <ul className="space-y-3 text-xs">
              <li>
                <button onClick={() => navigateTo("home")} className="hover:text-ipb-blue-400 transition-colors cursor-pointer text-left">
                  Beranda / Home
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo("sertifikasi")} className="hover:text-ipb-blue-400 transition-colors cursor-pointer text-left">
                  Daftar Skema Kompetensi
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo("jadwal")} className="hover:text-ipb-blue-400 transition-colors cursor-pointer text-left">
                  Jadwal Sertifikasi
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo("berita")} className="hover:text-ipb-blue-400 transition-colors cursor-pointer text-left">
                  Berita & Kegiatan
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo("pengumuman")} className="hover:text-ipb-blue-400 transition-colors cursor-pointer text-left">
                  Pengumuman Kelulusan
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo("download")} className="hover:text-ipb-blue-400 transition-colors cursor-pointer text-left">
                  Download Dokumen APL
                </button>
              </li>
            </ul>
          </div>

          {/* Portal Layanan */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white text-xs font-bold uppercase tracking-widest">Layanan Asesi</h3>
            <ul className="space-y-3 text-xs">
              <li>
                <button onClick={() => navigateTo("pendaftaran")} className="hover:text-ipb-blue-400 transition-colors cursor-pointer text-left">
                  Pendaftaran Sertifikasi Baru
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo("pengambilan")} className="hover:text-ipb-blue-400 transition-colors cursor-pointer text-left">
                  Alur Pengambilan Sertifikat
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo("verifikasi")} className="hover:text-ipb-blue-400 transition-colors cursor-pointer text-left">
                  Verifikasi Keaslian Sertifikat
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo("faq")} className="hover:text-ipb-blue-400 transition-colors cursor-pointer text-left">
                  Pertanyaan Populer (FAQ)
                </button>
              </li>
              <li>
                <a href="https://wa.me/628123456789" target="_blank" rel="noreferrer" className="hover:text-ipb-blue-400 transition-colors text-left flex items-center gap-1.5 text-sv-green-500 font-bold">
                  <span>Hubungi via WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Kontak / Hubungi */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white text-xs font-bold uppercase tracking-widest">Kontak Lembaga</h3>
            <ul className="space-y-3.5 text-xs">
              <li className="flex gap-2.5">
                <MapPin className="w-4 h-4 text-ipb-blue-500 flex-shrink-0 mt-0.5" />
                <span className="text-slate-500 leading-relaxed">
                  Kampus Cilibende, Jl. Cilibende No. 1, Babakan, Bogor Tengah, Kota Bogor, Jawa Barat 16128
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-ipb-blue-500 flex-shrink-0" />
                <span className="text-slate-500">(0251) 8376845</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-ipb-blue-500 flex-shrink-0" />
                <span className="text-slate-500">lsp.sv@apps.ipb.ac.id</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-ipb-blue-500 flex-shrink-0" />
                <span className="text-slate-500 font-semibold hover:text-ipb-blue-400 transition-colors cursor-pointer">sv.ipb.ac.id</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-slate-900 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-slate-650">
            &copy; 2026 LSP VOKASI IPB. All rights reserved.
          </p>
          <div className="flex gap-4 text-[11px] text-slate-650">
            <button onClick={() => navigateTo("profil-legal")} className="hover:text-slate-400">Kebijakan Privasi</button>
            <span>&bull;</span>
            <button onClick={() => navigateTo("profil-legal")} className="hover:text-slate-400">Kode Etik Asesi</button>
            <span>&bull;</span>
            <button onClick={() => navigateTo("admin-dashboard")} className="hover:text-ipb-blue-400 font-bold">CMS Admin Area</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
