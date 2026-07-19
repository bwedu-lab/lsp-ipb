import { useState, FormEvent } from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Search,
  FileText,
  User,
  Share2,
  Send,
  MessageSquare,
  Megaphone,
  CheckCircle,
  AlertTriangle,
  Award,
  Truck,
  QrCode,
  ShieldCheck,
  Download,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Mail,
  Phone,
  MessageCircle,
  Image as ImageIcon,
  Play,
  Printer,
  Eye,
  X
} from "lucide-react";
import {
  Jadwal,
  Berita,
  Pengumuman,
  Sertifikat,
  DownloadDoc,
  Gallery,
  Faq,
  Profil
} from "../types";

export function formatDateString(dateStr: string | null | undefined): string {
  if (!dateStr) return "-";
  const datePart = dateStr.includes("T") ? dateStr.split("T")[0] : dateStr.split(" ")[0];
  const parts = datePart.split("-");
  if (parts.length === 3 && parts[0].length === 4) {
    const [year, month, day] = parts;
    return `${day}-${month}-${year}`;
  }
  return dateStr;
}

// ==========================================
// 1. JADWAL VIEW
// ==========================================
export function JadwalView({ jadwals }: { jadwals: Jadwal[] }) {
  const [filterMonth, setFilterMonth] = useState("Semua");
  const [selectedJadwal, setSelectedJadwal] = useState<Jadwal | null>(null);

  const months = ["Semua", "Juli", "Agustus", "September"];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-extrabold text-ipb-blue-600 dark:text-ipb-blue-400 uppercase tracking-widest bg-ipb-blue-50 dark:bg-slate-800 px-3 py-1.5 rounded-md">
          Kalender Uji
        </span>
        <h2 className="text-2xl font-extrabold text-slate-950 dark:text-white">Jadwal Sertifikasi Kompetensi</h2>
        <p className="text-xs text-slate-500">Lihat tanggal pelaksanaan uji kompetensi luring terdekat dan asesi terdaftar.</p>
      </div>

      {/* Mini Month Filter */}
      <div className="flex justify-center gap-2">
        {months.map((m) => (
          <button
            key={m}
            onClick={() => setFilterMonth(m)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer min-h-[38px] ${
              filterMonth === m 
                ? "bg-ipb-blue-600 text-white shadow-md shadow-ipb-blue-500/10" 
                : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-350 hover:bg-slate-50"
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Column: Calendar visual grid */}
        <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-6 rounded-3xl shadow-sm space-y-4">
          <h3 className="font-extrabold text-sm text-slate-900 dark:text-white uppercase tracking-wider mb-2">Kalender Juli 2026</h3>
          <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold border-b border-slate-100 dark:border-slate-850 pb-2 text-slate-400">
            <span>Se</span><span>Se</span><span>Ra</span><span>Ka</span><span>Ju</span><span>Sa</span><span>Mi</span>
          </div>
          <div className="grid grid-cols-7 gap-2 text-center text-xs">
            {/* Pad calendar */}
            {Array.from({ length: 2 }).map((_, i) => <span key={`pad-${i}`} />)}
            {Array.from({ length: 31 }).map((_, i) => {
              const dayNum = i + 1;
              const dateStr = `2026-07-${dayNum.toString().padStart(2, "0")}`;
              const activeJadwal = jadwals.find((j) => j.date === dateStr);
              
              return (
                <button
                  key={dayNum}
                  onClick={() => activeJadwal && setSelectedJadwal(activeJadwal)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold cursor-pointer transition-all ${
                    activeJadwal
                      ? "bg-ipb-blue-600 text-white shadow-md hover:scale-110"
                      : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-650 dark:text-slate-300"
                  }`}
                >
                  {dayNum}
                </button>
              );
            })}
          </div>
          <div className="text-[10px] text-slate-400 flex items-center gap-1.5 mt-2">
            <span className="w-3 h-3 rounded-full bg-ipb-blue-500 inline-block" />
            <span>Hari yang disorot memiliki agenda pelaksanaan uji kompetensi.</span>
          </div>
        </div>

        {/* Right Column: Schedule detail list */}
        <div className="space-y-4">
          <h3 className="font-extrabold text-sm text-slate-900 dark:text-white uppercase tracking-wider">Daftar Sesi Jadwal</h3>
          {jadwals.map((j) => (
            <div
              key={j.id}
              onClick={() => setSelectedJadwal(j)}
              className={`p-5 bg-white dark:bg-slate-900 border rounded-2xl shadow-sm hover:shadow-md cursor-pointer transition-all ${
                selectedJadwal?.id === j.id ? "border-ipb-blue-600 ring-2 ring-ipb-blue-100 dark:ring-slate-850" : "border-slate-150 dark:border-slate-800"
              }`}
            >
              <div className="flex justify-between items-start gap-4">
                <h4 className="text-sm font-bold text-slate-950 dark:text-white leading-tight">{j.skemaTitle}</h4>
                <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                  j.status === "Penuh" ? "bg-rose-50 text-rose-600" : "bg-emerald-50 text-emerald-600"
                }`}>
                  {j.status}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-2 flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {j.tukName}</p>
              <p className="text-[11px] text-slate-400 mt-1 font-semibold">{formatDateString(j.date)} &bull; {j.time}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Schedule Sheet Modal */}
      {selectedJadwal && (
        <div className="bg-slate-50 dark:bg-slate-950/40 p-6 rounded-3xl border border-slate-150 dark:border-slate-800 space-y-4 max-w-xl mx-auto mt-6">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Detail Jadwal: {selectedJadwal.skemaTitle}</h3>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <p className="text-slate-400 font-bold uppercase text-[9px]">Pelaksanaan</p>
              <p className="font-semibold text-slate-800 dark:text-slate-200 mt-1">{formatDateString(selectedJadwal.date)}</p>
              <p className="text-slate-500 mt-0.5">{selectedJadwal.time}</p>
            </div>
            <div>
              <p className="text-slate-400 font-bold uppercase text-[9px]">Tempat Uji (TUK)</p>
              <p className="font-semibold text-slate-800 dark:text-slate-200 mt-1">{selectedJadwal.tukName}</p>
            </div>
            <div className="col-span-2">
              <p className="text-slate-400 font-bold uppercase text-[9px]">Asesor Penguji</p>
              <p className="font-semibold text-slate-800 dark:text-slate-200 mt-1">{selectedJadwal.assessors.join(", ")}</p>
            </div>
            <div>
              <p className="text-slate-400 font-bold uppercase text-[9px]">Sisa Kuota Kursi</p>
              <p className="font-extrabold text-slate-800 dark:text-slate-200 mt-1">{selectedJadwal.quota - selectedJadwal.registered} / {selectedJadwal.quota} Kursi</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// 2. BERITA / NEWS VIEW
// ==========================================
export function BeritaView({ beritas }: { beritas: Berita[] }) {
  const [selectedArticle, setSelectedArticle] = useState<Berita | null>(null);
  const [commentName, setCommentName] = useState("");
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState<Array<{ name: string; date: string; text: string }>>([
    { name: "Andi TRPL", date: "2026-07-05", text: "Mantap sekali SV IPB selalu mendukung sertifikasi mahasiswanya." }
  ]);

  const handlePostComment = (e: FormEvent) => {
    e.preventDefault();
    if (!commentName || !commentText) return;
    setComments((prev) => [...prev, { name: commentName, date: "2026-07-08", text: commentText }]);
    setCommentName("");
    setCommentText("");
  };

  if (selectedArticle) {
    return (
      <div className="space-y-6 max-w-3xl mx-auto animate-fade-in pb-12">
        <button
          onClick={() => setSelectedArticle(null)}
          className="px-4 py-2.5 bg-slate-100 dark:bg-slate-850 hover:bg-slate-200 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-xl cursor-pointer min-h-[38px] flex items-center justify-center"
        >
          &larr; Kembali ke Berita
        </button>

        <article className="space-y-4">
          <img src={selectedArticle.imageUrl} alt={selectedArticle.title} className="w-full h-80 object-cover rounded-3xl shadow-sm" />
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="px-2.5 py-0.5 bg-ipb-blue-50 text-ipb-blue-600 rounded-md uppercase font-bold">{selectedArticle.category}</span>
            <span>Oleh: <strong className="text-slate-650 dark:text-slate-350">{selectedArticle.author}</strong></span>
            <span>&bull;</span>
            <span>{formatDateString(selectedArticle.createdAt)}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white leading-tight">{selectedArticle.title}</h2>
          
          <div className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm whitespace-pre-line space-y-4 pt-4 border-t border-slate-100 dark:border-slate-850">
            {selectedArticle.content}
          </div>
        </article>

        {/* Social Share Mock */}
        <div className="flex items-center gap-3 pt-6 border-t border-slate-100 dark:border-slate-850">
          <span className="text-xs font-bold text-slate-400 uppercase">Share Artikel:</span>
          <button onClick={() => alert("Tautan artikel disalin!")} className="p-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 rounded-full cursor-pointer"><Share2 className="w-4 h-4 text-slate-600 dark:text-slate-300" /></button>
        </div>

        {/* Comments section */}
        <div className="pt-8 space-y-6">
          <h3 className="text-base font-extrabold text-slate-950 dark:text-white flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-ipb-blue-600" /> Komentar ({comments.length})
          </h3>
          <div className="space-y-4">
            {comments.map((c, i) => (
              <div key={i} className="p-4 bg-slate-50 dark:bg-slate-850 border border-slate-150 dark:border-slate-800 rounded-2xl text-xs">
                <p className="font-bold text-slate-800 dark:text-white mb-1">{c.name} <span className="text-slate-400 font-normal">({formatDateString(c.date)})</span></p>
                <p className="text-slate-600 dark:text-slate-305 leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handlePostComment} className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase">Tulis Komentar</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Nama Anda..."
                value={commentName}
                onChange={(e) => setCommentName(e.target.value)}
                className="px-3 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 rounded-[10px] text-xs outline-none focus:border-ipb-blue-500 focus:ring-2 focus:ring-ipb-blue-500/20 transition-all"
              />
            </div>
            <textarea
              placeholder="Isi komentar..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              rows={3}
              className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-855 border border-slate-200 dark:border-slate-750 rounded-[10px] text-xs outline-none focus:border-ipb-blue-500 focus:ring-2 focus:ring-ipb-blue-500/20 transition-all"
            />
            <button type="submit" className="px-4.5 py-2.5 bg-ipb-blue-600 hover:bg-ipb-blue-750 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer min-h-[38px] shadow-sm">
              Kirim Komentar <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-extrabold text-ipb-blue-600 dark:text-ipb-blue-400 uppercase tracking-widest bg-ipb-blue-50 dark:bg-slate-800 px-3 py-1.5 rounded-md">
          Portal Berita
        </span>
        <h2 className="text-2xl font-extrabold text-slate-950 dark:text-white">Berita, Artikel, & Edukasi</h2>
        <p className="text-xs text-slate-500">Dapatkan informasi berita terkini, artikel edukasi, dan tips jitu kelulusan sertifikasi BNSP.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {beritas.map((art) => (
          <div
            key={art.id}
            onClick={() => setSelectedArticle(art)}
            className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-0.5 cursor-pointer transition-all flex flex-col justify-between"
          >
            <img src={art.imageUrl} alt={art.title} className="w-full h-44 object-cover" />
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <span className="px-2 py-0.5 bg-ipb-blue-50 text-ipb-blue-600 text-[9px] font-bold rounded uppercase">{art.category}</span>
                <h3 className="text-sm font-bold text-slate-950 dark:text-white leading-tight mt-2 line-clamp-2 hover:text-ipb-blue-500">
                  {art.title}
                </h3>
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-400 pt-4 border-t border-slate-100 dark:border-slate-850 mt-4">
                <span>{formatDateString(art.createdAt)}</span>
                <span className="font-bold text-ipb-blue-600">Selengkapnya &rarr;</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// 3. PENGUMUMAN LULUS VIEW
// ==========================================
export function PengumumanView({ pengumumans }: { pengumumans: Pengumuman[] }) {
  const [query, setQuery] = useState("");

  const filtered = pengumumans.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.regNumber.toLowerCase().includes(query.toLowerCase()) ||
      p.skemaTitle.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-extrabold text-ipb-blue-600 dark:text-ipb-blue-400 uppercase tracking-widest bg-ipb-blue-50 dark:bg-slate-800 px-3 py-1.5 rounded-md">
          Pengumuman Hasil
        </span>
        <h2 className="text-2xl font-extrabold text-slate-950 dark:text-white font-sans">Daftar Kelulusan Sertifikasi</h2>
        <p className="text-xs text-slate-500">Verifikasi status kelulusan kompetensi kerja Anda secara mandiri di database resmi LSP SV IPB.</p>
      </div>

      <div className="max-w-md mx-auto relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Cari nama, nomor reg, atau skema..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-[10px] text-xs outline-none focus:border-ipb-blue-500 focus:ring-2 focus:ring-ipb-blue-500/20 shadow-sm transition-all"
        />
      </div>

      <div className="w-full overflow-x-auto border border-slate-150 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900">
        <table className="w-full text-left border-collapse text-xs min-w-[600px]">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-850 text-slate-500 font-bold border-b border-slate-100 dark:border-slate-800">
              <th className="p-3">Nama Lengkap</th>
              <th className="p-3">No. Registrasi</th>
              <th className="p-3">Skema Sertifikasi</th>
              <th className="p-3">Periode</th>
              <th className="p-3 text-center">Hasil Asesmen</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-850 text-slate-700 dark:text-slate-300">
            {filtered.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50/50">
                <td className="p-3 font-semibold">{p.name}</td>
                <td className="p-3 font-mono text-slate-400">{p.regNumber}</td>
                <td className="p-3 font-medium">{p.skemaTitle}</td>
                <td className="p-3">{p.period}</td>
                <td className="p-3 text-center">
                  <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold leading-none inline-block ${
                    p.status === "Lulus" || p.status === "Kompeten"
                      ? "bg-emerald-50 text-emerald-600"
                      : p.status === "Belum Kompeten"
                      ? "bg-rose-50 text-rose-600"
                      : "bg-amber-50 text-amber-600"
                  }`}>
                    {p.status === "Lulus" || p.status === "Kompeten" ? "K (KOMPETEN)" : p.status === "Belum Kompeten" ? "BK (BELUM KOMPETEN)" : "MENUNGGU PLENO"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ==========================================
// 4. PENGAMBILAN SERTIFIKAT VIEW
// ==========================================
export function PengambilanView({ sertifikats }: { sertifikats: Sertifikat[] }) {
  const [query, setQuery] = useState("");
  const [matched, setMatched] = useState<Sertifikat | null>(null);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const found = sertifikats.find(
      (c) =>
        c.participantName.toLowerCase().includes(query.toLowerCase()) ||
        c.certNumber.toLowerCase().includes(query.toLowerCase())
    );
    if (found) {
      setMatched(found);
    } else {
      setMatched(null);
      alert("Status pengambilan data asesi tidak ditemukan.");
    }
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-xl mx-auto">
      <div className="text-center space-y-3">
        <span className="text-xs font-extrabold text-ipb-blue-600 dark:text-ipb-blue-400 uppercase tracking-widest bg-ipb-blue-50 dark:bg-slate-800 px-3 py-1.5 rounded-md">
          Portal Logistik
        </span>
        <h2 className="text-2xl font-extrabold text-slate-950 dark:text-white">Pelacakan Ambil Sertifikat</h2>
        <p className="text-xs text-slate-500">Ketikkan nama lengkap Anda atau nomor sertifikat untuk memeriksa status penyiapan fisik dokumen.</p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="text"
          placeholder="Nama asesi atau nomor sertifikat..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-[10px] text-xs outline-none focus:border-ipb-blue-500 focus:ring-2 focus:ring-ipb-blue-500/20 shadow-sm transition-all"
        />
        <button type="submit" className="px-5 py-2.5 bg-ipb-blue-600 hover:bg-ipb-blue-750 text-white font-bold text-xs rounded-xl cursor-pointer min-h-[38px] shadow-md shadow-ipb-blue-500/10">
          Cari Data
        </button>
      </form>

      {matched && (
        <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-6 rounded-3xl shadow-sm space-y-5">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">{matched.participantName}</h3>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">{matched.certNumber}</p>
            </div>
            <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold ${
              matched.status === "Sudah Diambil" 
                ? "bg-emerald-50 text-emerald-600" 
                : matched.status === "Sudah Terbit" || matched.status === "Belum Diambil"
                ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400"
                : "bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-400"
            }`}>
              {matched.status === "Sudah Terbit" || matched.status === "Belum Diambil" 
                ? "Sudah Terbit (Siap Diambil)" 
                : matched.status === "Menunggu"
                ? "Menunggu Proses Cetak"
                : matched.status}
            </span>
          </div>

          <div className="space-y-2 text-xs border-t border-slate-100 dark:border-slate-850 pt-4">
            <div className="flex justify-between">
              <span className="text-slate-400">Skema:</span>
              <span className="font-bold">{matched.skemaTitle}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Tanggal Terbit:</span>
              <span className="font-bold">{formatDateString(matched.issuedDate)}</span>
            </div>
            {matched.resiNumber && (
              <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-850 p-3 rounded-xl border border-slate-150 dark:border-slate-800 mt-2">
                <span className="text-slate-400 flex items-center gap-1"><Truck className="w-4 h-4 text-ipb-blue-600" /> Resi Kirim (JNE):</span>
                <span className="font-mono font-black text-slate-850 dark:text-white">{matched.resiNumber}</span>
              </div>
            )}
          </div>

          {(matched.status === "Belum Diambil" || matched.status === "Sudah Terbit") && (
            <div className="bg-ipb-blue-50/50 dark:bg-slate-850/50 p-3.5 rounded-xl border border-ipb-blue-100 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-350 leading-relaxed">
              <strong>Info Pengambilan:</strong> Sertifikat fisik Anda sudah dicetak dan siap diambil di Kantor LSP Kampus Cilibende Sekolah Vokasi IPB pada jam kerja operasional (Senin-Jumat, 08:00 - 15:30 WIB).
            </div>
          )}

          {matched.status === "Menunggu" && (
            <div className="bg-amber-50/50 dark:bg-slate-850/30 p-3.5 rounded-xl border border-amber-100 dark:border-slate-800/80 text-[11px] text-slate-600 dark:text-slate-350 leading-relaxed">
              <strong>Status Penyiapan:</strong> Sertifikat kompetensi fisik Anda sedang dalam antrean proses pencetakan blanko negara atau penandatanganan legalitas oleh Ketua Dewan LSP SV IPB. Silakan cek berkala.
            </div>
          )}

          {matched.status === "Sudah Diambil" && (
            <div className="bg-emerald-50/50 dark:bg-slate-850/35 p-3.5 rounded-xl border border-emerald-100 dark:border-slate-800/80 text-[11px] text-slate-600 dark:text-slate-350 leading-relaxed">
              <strong>Sertifikat Diambil:</strong> Berkas fisik sertifikat resmi Anda telah berhasil diambil oleh asesi yang bersangkutan. Terima kasih.
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ==========================================
// 5. VERIFIKASI KEASLIAN SERTIFIKAT
// ==========================================
export function VerifikasiView({ onVerifyCert }: { onVerifyCert: (no: string) => Promise<{ success: boolean; cert?: Sertifikat }> }) {
  const [certNumber, setCertNumber] = useState("");
  const [verifiedCert, setVerifiedCert] = useState<Sertifikat | null>(null);
  const [isChecked, setIsChecked] = useState(false);
  const [showCertModal, setShowCertModal] = useState(false);

  const handleVerify = async (e: FormEvent) => {
    e.preventDefault();
    if (!certNumber) return;
    const result = await onVerifyCert(certNumber);
    setIsChecked(true);
    if (result.success && result.cert) {
      setVerifiedCert(result.cert);
    } else {
      setVerifiedCert(null);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-xl mx-auto">
      <div className="text-center space-y-3">
        <span className="text-xs font-extrabold text-ipb-blue-600 dark:text-ipb-blue-400 uppercase tracking-widest bg-ipb-blue-50 dark:bg-slate-800 px-3 py-1.5 rounded-md">
          Sistem Keaslian
        </span>
        <h2 className="text-2xl font-extrabold text-slate-950 dark:text-white">Verifikasi Keaslian Sertifikat</h2>
        <p className="text-xs text-slate-500">Scan QR Code asesi atau masukkan nomor sertifikat BNSP di bawah untuk melakukan audit legalitas.</p>
      </div>

      <form onSubmit={handleVerify} className="flex gap-2">
        <input
          type="text"
          placeholder="cth: SV-IPB.LSP.JWD-2026-100293"
          value={certNumber}
          onChange={(e) => setCertNumber(e.target.value)}
          className="flex-1 px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-[10px] text-xs outline-none focus:border-ipb-blue-500 focus:ring-2 focus:ring-ipb-blue-500/20 shadow-sm transition-all"
        />
        <button type="submit" className="px-5 py-2.5 bg-ipb-blue-600 hover:bg-ipb-blue-750 text-white font-bold text-xs rounded-xl cursor-pointer min-h-[38px] shadow-md shadow-ipb-blue-500/10">
          Verifikasi
        </button>
      </form>

      {isChecked && (
        <div className="animate-scale-up">
          {verifiedCert ? (
            <>
              {/* Screen Only Verification Card */}
              <div className="bg-gradient-to-br from-amber-50 to-amber-100/30 dark:from-slate-900 dark:to-slate-850 border border-amber-300 dark:border-amber-900/60 p-8 rounded-3xl shadow-xl space-y-6 relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber-500/10 rounded-full blur-xl"></div>
                
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-8 h-8 text-amber-500" />
                  <div>
                    <span className="text-[10px] font-black text-amber-600 bg-amber-500/10 px-2 py-0.5 rounded uppercase">Verified Authenticity</span>
                    <h3 className="text-sm font-black text-slate-900 dark:text-white mt-1">Sertifikat Resmi & Valid</h3>
                  </div>
                </div>

                {/* Gold border credential preview */}
                <div className="border-2 border-dashed border-amber-250 p-5 rounded-2xl bg-white/90 dark:bg-slate-905 space-y-3.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Pemegang Sertifikat:</span>
                    <strong className="text-slate-850 dark:text-slate-100">{verifiedCert.participantName}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Nomor Registrasi BNSP:</span>
                    <span className="font-mono font-bold">{verifiedCert.certNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Skema Kompetensi:</span>
                    <span className="font-semibold">{verifiedCert.skemaTitle}</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-100 dark:border-slate-800 pt-2.5">
                    <span className="text-slate-400">Tanggal Terbit:</span>
                    <span>{formatDateString(verifiedCert.issuedDate)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Masa Berlaku Akhir:</span>
                    <span className="text-rose-600 font-bold">{formatDateString(verifiedCert.expiryDate)} (AKTIF)</span>
                  </div>
                </div>

                {/* View Certificate Button for Competent Candidate */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setShowCertModal(true)}
                    className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-extrabold text-xs rounded-xl shadow-lg transition-all cursor-pointer transform hover:-translate-y-0.5 min-h-[44px]"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Lihat Sertifikat</span>
                  </button>
                </div>
                
                <p className="text-[10px] text-slate-400 text-center">Data ini disinkronkan langsung dengan repositori P1 Lembaga Sertifikasi Profesi LSP VOKASI IPB.</p>
              </div>

              {/* Certificate Modal Overlay */}
              {showCertModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
                  <div className="relative bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 animate-scale-up my-8">
                    {/* Modal Header */}
                    <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-850">
                      <div className="flex items-center gap-2">
                        <Award className="w-5 h-5 text-amber-500" />
                        <span className="text-sm font-bold text-slate-850 dark:text-white">Tampilan Sertifikat</span>
                      </div>
                      <button
                        onClick={() => setShowCertModal(false)}
                        className="p-1.5 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer min-h-[32px] min-w-[32px] flex items-center justify-center"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Modal Content - Scrollable for mobile */}
                    <div className="p-6 max-h-[70vh] overflow-y-auto bg-slate-50 dark:bg-slate-950 flex justify-center">
                      {/* Gorgeous Certificate Document Layout */}
                      <div className="bg-white text-slate-950 p-6 sm:p-12 rounded-none border-[12px] border-double border-amber-600 w-full max-w-xl mx-auto shadow-md relative" style={{ fontFamily: "'Inter', sans-serif" }}>
                        {/* Header Logo & Institution Name */}
                        <div className="text-center border-b-4 border-slate-900 pb-5 mb-6 sm:mb-8">
                          <div className="flex justify-center items-center gap-3 sm:gap-4">
                            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-ipb-blue-600 to-ipb-blue-700 rounded-2xl flex items-center justify-center text-white font-black text-base sm:text-xl shadow-md border-2 border-amber-500">
                              IPB
                            </div>
                            <div className="text-left">
                              <h1 className="text-xs sm:text-base font-extrabold tracking-wider text-slate-950 uppercase leading-none">Sekolah Vokasi IPB</h1>
                              <h2 className="text-[10px] sm:text-xs font-black text-ipb-blue-600 uppercase tracking-widest mt-1 sm:mt-1.5 leading-none">Lembaga Sertifikasi Profesi (LSP P1 SV IPB)</h2>
                              <p className="text-[8px] sm:text-[9px] text-slate-500 mt-1">Jl. Cilibende No. 1, Kampus Cilibende, Bogor, Jawa Barat 16151 | Telp: (0251) 8376845</p>
                            </div>
                          </div>
                        </div>

                        {/* Document Title & Icon */}
                        <div className="text-center space-y-1 sm:space-y-2 my-6 sm:my-8">
                          <Award className="w-10 h-10 sm:w-14 sm:h-14 text-amber-600 mx-auto" />
                          <h3 className="text-xs sm:text-base font-black text-slate-900 uppercase tracking-widest mt-2">Surat Keterangan Verifikasi Kredensial</h3>
                          <p className="text-[8px] sm:text-[10px] font-mono font-bold text-slate-400">NOMOR VERIFIKASI ELEKTRONIK: IPB.LSP-VERIF.{verifiedCert.certNumber.split("-").pop() || "VALID"}</p>
                        </div>

                        {/* Statement */}
                        <p className="text-[10px] sm:text-xs text-slate-700 text-center leading-relaxed max-w-xl mx-auto mb-6 sm:mb-8">
                          Lembaga Sertifikasi Profesi Sekolah Vokasi Institut Pertanian Bogor (LSP P1 SV IPB) menyatakan secara resmi bahwa asesi di bawah ini dinyatakan <strong>Kompeten (Lulus)</strong> dan tercatat secara sah di basis data nasional/lisensi BNSP:
                        </p>

                        {/* Info Table / Grid */}
                        <div className="bg-slate-50 border-2 border-slate-200 p-4 sm:p-6 rounded-2xl mb-8 sm:mb-10 max-w-xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-y-3 sm:gap-y-4 gap-x-6 text-[11px] sm:text-xs shadow-sm">
                          <div className="sm:col-span-2 border-b pb-2">
                            <span className="text-[8px] sm:text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Pemegang Sertifikasi / Asesi</span>
                            <span className="text-xs sm:text-sm font-extrabold text-slate-900">{verifiedCert.participantName}</span>
                          </div>
                          <div className="sm:col-span-2 border-b pb-2">
                            <span className="text-[8px] sm:text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Skema Kompetensi Sertifikasi</span>
                            <span className="text-xs sm:text-sm font-bold text-slate-900">{verifiedCert.skemaTitle}</span>
                          </div>
                          <div>
                            <span className="text-[8px] sm:text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Nomor Registrasi BNSP</span>
                            <span className="text-[10px] sm:text-xs font-mono font-bold text-slate-850">{verifiedCert.certNumber}</span>
                          </div>
                          <div>
                            <span className="text-[8px] sm:text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Status Asesmen</span>
                            <span className="text-[10px] sm:text-xs font-black text-emerald-600 uppercase">K (KOMPETEN) / LULUS</span>
                          </div>
                          <div className="border-t pt-2">
                            <span className="text-[8px] sm:text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Tanggal Terbit</span>
                            <span className="text-[10px] sm:text-xs font-bold text-slate-800">{formatDateString(verifiedCert.issuedDate)}</span>
                          </div>
                          <div className="border-t pt-2">
                            <span className="text-[8px] sm:text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Masa Berlaku</span>
                            <span className="text-[10px] sm:text-xs font-bold text-slate-800">{formatDateString(verifiedCert.expiryDate)} (Aktif)</span>
                          </div>
                        </div>

                        {/* Validation Stamp / Seal Block */}
                        <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end max-w-xl mx-auto mt-8 sm:mt-12 border-t border-dashed pt-6 gap-4">
                          <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-300 px-4 py-2.5 rounded-2xl w-full sm:w-auto justify-center sm:justify-start">
                            <ShieldCheck className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-600" />
                            <div>
                              <span className="text-[8px] font-black uppercase text-emerald-600 tracking-wider">Keaslian Kredensial</span>
                              <p className="text-[10px] sm:text-[11px] font-black text-slate-950">VERIFIED AUTOMATED</p>
                            </div>
                          </div>
                          
                          <div className="text-center sm:text-right space-y-1 w-full sm:w-auto">
                            <p className="text-[8px] sm:text-[9px] text-slate-400 font-bold uppercase tracking-wider leading-none">Sistem Verifikasi LSP SV IPB</p>
                            <div className="w-full sm:w-36 h-10 sm:h-12 border-2 border-dashed border-slate-300 rounded-lg flex items-center justify-center text-slate-400 font-mono text-[8px] sm:text-[9px] uppercase tracking-widest bg-slate-50">
                              ELECTRONIC SEAL
                            </div>
                            <p className="text-[8px] text-slate-400 leading-none">Tanggal Verifikasi: {new Date().toLocaleDateString("id-ID")}</p>
                          </div>
                        </div>

                        {/* Verification Info Footnote */}
                        <div className="text-center mt-8 sm:mt-12 text-[8px] sm:text-[10px] text-slate-400 leading-relaxed max-w-xl mx-auto border-t pt-6">
                          Dokumen verifikasi ini merupakan salinan digital resmi dari basis data LSP SV IPB yang disinkronkan secara legal. Keaslian dokumen dapat diaudit ulang kapan saja melalui portal lsp.svipb.ac.id/verifikasi.
                        </div>
                      </div>
                    </div>
                    
                    {/* Modal Footer */}
                    <div className="flex justify-end px-6 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-850">
                      <button
                        type="button"
                        onClick={() => setShowCertModal(false)}
                        className="px-4 py-2 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-750 dark:text-slate-200 font-bold text-xs rounded-xl transition-all cursor-pointer min-h-[38px]"
                      >
                        Tutup
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/60 p-6 rounded-2xl text-center space-y-3">
              <AlertTriangle className="w-10 h-10 text-rose-500 mx-auto" />
              <h4 className="text-sm font-bold text-rose-950 dark:text-rose-450">Kredensial Tidak Terverifikasi</h4>
              <p className="text-xs text-slate-500">Nomor sertifikat yang dimasukkan tidak cocok dengan basis data terbitan LSP VOKASI IPB. Pastikan penulisan kode benar.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ==========================================
// 6. DOWNLOAD PORTAL VIEW
// ==========================================
export function DownloadView({ docs }: { docs: DownloadDoc[] }) {
  const [selectedCat, setSelectedCat] = useState("Semua");
  const categories = ["Semua", "Panduan", "FR.APL", "Manual", "SOP", "SK"];

  const filtered = docs.filter((d) => selectedCat === "Semua" || d.category === selectedCat);

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-extrabold text-ipb-blue-600 dark:text-ipb-blue-400 uppercase tracking-widest bg-ipb-blue-50 dark:bg-slate-800 px-3 py-1.5 rounded-md">
          Portal Dokumen
        </span>
        <h2 className="text-2xl font-extrabold text-slate-950 dark:text-white">Download Dokumen Resmi LSP</h2>
        <p className="text-xs text-slate-500">Unduh dokumen panduan registrasi, formulir asesi mandiri FR.APL.01 & 02, serta regulasi standar.</p>
      </div>

      <div className="flex flex-wrap justify-center gap-1.5">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCat(cat)}
            className={`px-3.5 py-2.5 rounded-xl text-[10px] font-bold cursor-pointer transition-all min-h-[38px] ${
              selectedCat === cat 
                ? "bg-ipb-blue-600 text-white shadow-sm shadow-ipb-blue-500/10" 
                : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="w-full overflow-x-auto border border-slate-150 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900">
        <table className="w-full text-left border-collapse text-xs min-w-[650px]">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-850 text-slate-500 font-bold border-b border-slate-100 dark:border-slate-800">
              <th className="p-3">Nama Dokumen File</th>
              <th className="p-3">Kategori</th>
              <th className="p-3 text-center">Ukuran</th>
              <th className="p-3 text-center">Unduhan</th>
              <th className="p-3 text-right">Tindakan</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-850 text-slate-700 dark:text-slate-300">
            {filtered.map((d) => (
              <tr key={d.id} className="hover:bg-slate-50/50">
                <td className="p-3 font-semibold">{d.title}</td>
                <td className="p-3 font-bold text-ipb-blue-600">{d.category}</td>
                <td className="p-3 text-center">{d.fileSize}</td>
                <td className="p-3 text-center font-mono text-slate-400">{d.downloadCount} kali</td>
                <td className="p-3 text-right">
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      d.downloadCount += 1;
                      alert(`Simulasi pengunduhan file: ${d.title}`);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-50 hover:bg-ipb-blue-600 hover:text-white dark:bg-slate-800 dark:hover:bg-ipb-blue-600 text-[10px] font-bold rounded-xl border border-slate-200 dark:border-slate-700 transition-all min-h-[34px] cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" /> Download
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function getYoutubeEmbedUrl(url: string): string {
  if (!url) return "";
  if (url.includes("/embed/")) return url;
  
  // Handle shorts
  if (url.includes("/shorts/")) {
    const parts = url.split("/shorts/");
    if (parts.length > 1) {
      const id = parts[1].split(/[?#&]/)[0];
      return `https://www.youtube.com/embed/${id}`;
    }
  }

  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  if (match && match[2].length === 11) {
    return `https://www.youtube.com/embed/${match[2]}`;
  }
  return url;
}

// ==========================================
// 7. GALERI KEGIATAN VIEW
// ==========================================
export function GaleriView({ galleries }: { galleries: Gallery[] }) {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-extrabold text-ipb-blue-600 dark:text-ipb-blue-400 uppercase tracking-widest bg-ipb-blue-50 dark:bg-slate-800 px-3 py-1.5 rounded-md">
          Galeri Media
        </span>
        <h2 className="text-2xl font-extrabold text-slate-950 dark:text-white">Dokumentasi & Kegiatan Media</h2>
        <p className="text-xs text-slate-500">Melihat cuplikan foto pelaksanaan asesmen kompetensi riil dan video profil laborat.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {galleries.map((gal) => {
          const isYoutube = gal.url.includes("youtube") || gal.url.includes("youtu.be") || gal.url.includes("embed");
          const videoSrc = isYoutube ? getYoutubeEmbedUrl(gal.url) : gal.url;
          
          return (
            <div key={gal.id} className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md hover:border-ipb-blue-500/20 transition-all duration-300">
              {gal.type === "Foto" ? (
                <img 
                  src={gal.url} 
                  alt={gal.title} 
                  className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500" 
                  onError={(e) => { 
                    (e.target as any).src = "https://images.unsplash.com/photo-1594322436404-5a0526db4d13?q=80&w=300"; 
                  }}
                />
              ) : (
                <div className="relative w-full h-48 bg-slate-950 overflow-hidden">
                  {isYoutube ? (
                    <iframe
                      src={videoSrc}
                      title={gal.title}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      referrerPolicy="no-referrer"
                    ></iframe>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900 text-white p-4 text-center">
                      <Play className="w-10 h-10 text-rose-500 animate-pulse mb-2" />
                      <a href={gal.url} target="_blank" rel="noopener noreferrer" className="text-[10px] text-slate-300 underline font-semibold hover:text-white line-clamp-2">
                        Putar Video Eksternal ➔
                      </a>
                    </div>
                  )}
                  <span className="absolute bottom-2 left-2 text-[8px] font-extrabold bg-slate-950/80 text-white px-1.5 py-0.5 rounded tracking-wider uppercase z-10 font-mono">Video Dokumentasi</span>
                </div>
              )}
              <div className="p-4 border-t border-slate-50 dark:border-slate-850">
                <span className="text-[9px] font-bold text-slate-400 uppercase">{gal.album}</span>
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-1 line-clamp-2">{gal.title}</h4>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ==========================================
// 8. FAQ ACCORDION VIEW
// ==========================================
export function FAQView({ faqs }: { faqs: Faq[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="space-y-8 animate-fade-in max-w-2xl mx-auto">
      <div className="text-center space-y-3">
        <span className="text-xs font-extrabold text-ipb-blue-600 dark:text-ipb-blue-400 uppercase tracking-widest bg-ipb-blue-50 dark:bg-slate-800 px-3 py-1.5 rounded-md">
          Hub Bantuan
        </span>
        <h2 className="text-2xl font-extrabold text-slate-950 dark:text-white">Frequently Asked Questions</h2>
        <p className="text-xs text-slate-500">Menyediakan jawaban cepat seputar tata cara pendaftaran, pembayaran, dan ujian.</p>
      </div>

      <div className="space-y-4">
        {faqs.map((f) => {
          const isOpen = openId === f.id;
          return (
            <div key={f.id} className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:border-ipb-blue-500/25 transition-all duration-300">
              <button
                onClick={() => setOpenId(isOpen ? null : f.id)}
                className="w-full text-left p-5 flex items-center justify-between gap-4 cursor-pointer min-h-[44px]"
              >
                <span className="text-xs font-bold text-slate-850 dark:text-slate-100">{f.question}</span>
                {isOpen ? <ChevronUp className="w-4 h-4 text-slate-450" /> : <ChevronDown className="w-4 h-4 text-slate-455" />}
              </button>
              {isOpen && (
                <div className="p-5 bg-slate-50/50 dark:bg-slate-850 border-t border-slate-100 dark:border-slate-850 text-xs text-slate-650 dark:text-slate-350 leading-relaxed animate-fade-in">
                  {f.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ==========================================
// 9. KONTAK VIEW & CONTACT FORM
// ==========================================
export function KontakView({ profil }: { profil?: Profil | null }) {
  const [form, setForm] = useState({ name: "", email: "", msg: "" });

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.msg) return;
    alert(`Terima kasih ${form.name}. Pesan Anda sudah terkirim ke tim administrator.`);
    setForm({ name: "", email: "", msg: "" });
  };

  return (
    <div className="space-y-12 animate-fade-in">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-extrabold text-ipb-blue-600 dark:text-ipb-blue-400 uppercase tracking-widest bg-ipb-blue-50 dark:bg-slate-800 px-3 py-1.5 rounded-md">
          Hubungi Kami
        </span>
        <h2 className="text-2xl font-extrabold text-slate-950 dark:text-white">Kontak & Layanan Informasi</h2>
        <p className="text-xs text-slate-500">Hubungi call center resmi kami atau kirim pesan formulir untuk penawaran kerja sama.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Contact info card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-8 rounded-3xl shadow-sm space-y-6">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white font-sans">Kantor Sekretariat LSP SV IPB</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Silakan mengunjungi sekretariat kami untuk urusan legalitas skema sertifikasi, verifikasi berkas asesi khusus, maupun penawaran Tempat Uji Kompetensi baru.
          </p>

          <ul className="space-y-4 text-xs text-slate-605 dark:text-slate-350">
            <li className="flex gap-2.5">
              <MapPin className="w-5 h-5 text-ipb-blue-600 flex-shrink-0" />
              <span>{profil?.contactAddress || "Kampus Cilibende SV IPB, Babakan, Bogor Tengah, Kota Bogor, Jawa Barat 16128"}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-5 h-5 text-ipb-blue-600 flex-shrink-0" />
              <span>{profil?.contactPhone || "(0251) 8376845"}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-5 h-5 text-ipb-blue-600 flex-shrink-0" />
              <span>{profil?.contactEmail || "lsp.sv@apps.ipb.ac.id"}</span>
            </li>
          </ul>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-850 flex flex-wrap gap-3">
            <a href={`https://wa.me/${(profil?.contactWhatsapp || "628123456789").replace(/[^0-9]/g, "")}`} target="_blank" rel="noreferrer" className="px-4.5 py-2.5 bg-sv-green-500 hover:bg-sv-green-600 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 min-h-[38px] shadow-md shadow-sv-green-500/10">
              <MessageCircle className="w-4 h-4" /> Hubungi WhatsApp
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSend} className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-8 rounded-3xl shadow-sm space-y-4">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white font-sans">Kirim Formulir Pesan</h3>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-405 uppercase">Nama Lengkap</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="cth: Ahmad Fauzi"
              className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 rounded-[10px] text-xs outline-none focus:border-ipb-blue-500 focus:ring-2 focus:ring-ipb-blue-500/20 transition-all"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-405 uppercase">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="cth: fauzi@ipb.ac.id"
              className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 rounded-[10px] text-xs outline-none focus:border-ipb-blue-500 focus:ring-2 focus:ring-ipb-blue-500/20 transition-all"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-405 uppercase">Detail Pesan / Pertanyaan</label>
            <textarea
              value={form.msg}
              onChange={(e) => setForm({ ...form, msg: e.target.value })}
              placeholder="Detail pesan Anda..."
              rows={4}
              className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 rounded-[10px] text-xs outline-none focus:border-ipb-blue-500 focus:ring-2 focus:ring-ipb-blue-500/20 transition-all"
            />
          </div>
          <button type="submit" className="px-5 py-2.5 bg-ipb-blue-600 hover:bg-ipb-blue-750 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer min-h-[38px] shadow-md shadow-ipb-blue-500/10">
            Kirim Pesan <Send className="w-3.5 h-3.5" />
          </button>
        </form>

      </div>

      {/* Map view container */}
      <div className="border border-slate-150 dark:border-slate-800 rounded-3xl overflow-hidden h-64 bg-slate-200 relative flex items-center justify-center">
        <div className="absolute inset-0 bg-slate-100 dark:bg-slate-950 flex flex-col items-center justify-center space-y-2 p-4 text-center">
          <MapPin className="w-8 h-8 text-rose-500 animate-bounce" />
          <p className="text-xs font-bold text-slate-850 dark:text-white">Interactive Map: {profil?.contactMapTitle || "Sekolah Vokasi IPB Kampus Cilibende"}</p>
          <p className="text-[10px] text-slate-450 dark:text-slate-400">{profil?.contactMapAddress || "Jl. Cilibende No.1, Babakan, Bogor Tengah"}</p>
          <a
            href={profil?.contactMapUrl || "https://maps.google.com"}
            target="_blank"
            rel="noreferrer"
            className="px-3.5 py-2 bg-white dark:bg-slate-850 hover:bg-slate-50 dark:hover:bg-slate-800 shadow text-[10px] font-bold rounded-lg border border-slate-200 dark:border-slate-700 flex items-center gap-1 mt-1 text-ipb-blue-600 dark:text-ipb-blue-400 min-h-[32px]"
          >
            Buka di Google Maps <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
