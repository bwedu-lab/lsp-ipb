import { useState, useEffect } from "react";
import {
  Search,
  Filter,
  Layers,
  UserCheck,
  FileText,
  HelpCircle,
  CheckCircle,
  BookOpen,
  X
} from "lucide-react";
import { Skema } from "../types";

interface SertifikasiViewProps {
  skemas: Skema[];
  onSelectSkemaForRegistration: (skema: Skema) => void;
  // Option to pre-open a schema detail from outside
  preSelectedSkema: Skema | null;
}

export default function SertifikasiView({
  skemas,
  onSelectSkemaForRegistration,
  preSelectedSkema
}: SertifikasiViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedField, setSelectedField] = useState("Semua");
  const [selectedType, setSelectedType] = useState("Semua");
  const [selectedLevel, setSelectedLevel] = useState<number | "Semua">("Semua");
  const [selectedSkema, setSelectedSkema] = useState<Skema | null>(preSelectedSkema);

  useEffect(() => {
    setSelectedSkema(preSelectedSkema);
  }, [preSelectedSkema]);

  // Extract unique fields & types for dynamic filtering
  const fields = ["Semua", ...Array.from(new Set(skemas.map((s) => s.field)))];
  const types = ["Semua", ...Array.from(new Set(skemas.map((s) => s.type)))];
  const levels = ["Semua", 2, 3, 4, 5];

  // Filtering Logic
  const filteredSkemas = skemas.filter((s) => {
    const matchesStatus = s.status !== "Nonaktif";
    const matchesSearch =
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesField = selectedField === "Semua" || s.field === selectedField;
    const matchesType = selectedType === "Semua" || s.type === selectedType;
    const matchesLevel = selectedLevel === "Semua" || s.level === selectedLevel;
    
    return matchesStatus && matchesSearch && matchesField && matchesType && matchesLevel;
  });

  return (
    <div id="sertifikasi-portal" className="space-y-8 relative">
      
      {/* Header and Search */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-extrabold text-ipb-blue-600 dark:text-ipb-blue-400 uppercase tracking-widest bg-ipb-blue-50 dark:bg-slate-800 px-3 py-1.5 rounded-md">
          Portal Skema
        </span>
        <h2 className="text-3xl font-extrabold text-slate-950 dark:text-white tracking-tight">
          Daftar Skema Sertifikasi Kompetensi
        </h2>
        <p className="text-xs text-slate-500">
          Cari dan temukan skema kompetensi kerja berstandar BNSP yang sesuai dengan program studi atau keahlian profesional Anda.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* FILTERS SIDEBAR */}
        <aside id="filters-sidebar" className="lg:col-span-1 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-6 rounded-3xl shadow-sm h-fit space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-50 dark:border-slate-800 pb-3">
            <Filter className="w-4 h-4 text-ipb-blue-650" />
            <h3 className="font-bold text-sm text-slate-950 dark:text-white uppercase tracking-wider">Filter Skema</h3>
          </div>

          {/* Search Box */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase">Kata Kunci</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Kode atau nama skema..."
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[10px] text-xs focus:border-ipb-blue-500 focus:ring-2 focus:ring-ipb-blue-500/20 outline-none transition-all"
              />
            </div>
          </div>

          {/* Bidang Field */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase">Program Studi</label>
            <select
              value={selectedField}
              onChange={(e) => setSelectedField(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[10px] text-xs focus:border-ipb-blue-500 focus:ring-2 focus:ring-ipb-blue-500/20 outline-none transition-all"
            >
              {fields.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          {/* Jenis Type */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase">Jenis Skema</label>
            <div className="flex flex-wrap gap-2">
              {types.map((t) => (
                <button
                  key={t}
                  onClick={() => setSelectedType(t)}
                  className={`px-3 py-2 rounded-xl text-[10px] font-bold cursor-pointer transition-all min-h-[38px] ${
                    selectedType === t
                      ? "bg-ipb-blue-600 text-white shadow-sm"
                      : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-700"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Level Level */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase">Jenjang KKNI</label>
            <div className="flex gap-1.5 flex-wrap">
              {levels.map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setSelectedLevel(lvl as any)}
                  className={`px-2.5 py-2 rounded-xl text-[10px] font-bold cursor-pointer transition-all min-h-[38px] ${
                    selectedLevel === lvl
                      ? "bg-ipb-blue-600 text-white shadow-sm"
                      : "bg-slate-50 dark:bg-slate-800 text-slate-650 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                  }`}
                >
                  {lvl === "Semua" ? "Semua" : `Lvl ${lvl}`}
                </button>
              ))}
            </div>
          </div>

        </aside>

        {/* SKEMA GRID */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <p>Menampilkan <span className="font-bold text-slate-800 dark:text-white">{filteredSkemas.length}</span> skema kompetensi</p>
            {(searchQuery || selectedField !== "Semua" || selectedType !== "Semua" || selectedLevel !== "Semua") && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedField("Semua");
                  setSelectedType("Semua");
                  setSelectedLevel("Semua");
                }}
                className="text-rose-600 font-bold hover:underline cursor-pointer min-h-[32px]"
              >
                Reset Filter
              </button>
            )}
          </div>

          {filteredSkemas.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredSkemas.map((skema) => (
                <div
                  key={skema.id}
                  className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:border-ipb-blue-600 dark:hover:border-ipb-blue-400 hover:shadow-xl hover:-translate-y-0.5 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start gap-4 mb-3">
                      <span className="px-2.5 py-0.5 bg-ipb-blue-50 dark:bg-slate-800 text-ipb-blue-600 dark:text-ipb-blue-400 text-[10px] font-bold rounded-md uppercase">
                        {skema.type} &bull; KKNI Lvl {skema.level}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">{skema.code}</span>
                    </div>
                    
                    <h3 className="text-base font-extrabold text-slate-950 dark:text-white mb-2 leading-tight">
                      {skema.title}
                    </h3>
                    <p className="text-xs text-slate-500 mb-4">{skema.field}</p>

                    <div className="space-y-2 pt-3 border-t border-slate-50 dark:border-slate-800/80 text-xs text-slate-650 dark:text-slate-350">
                      <div className="flex justify-between">
                        <span>Unit Kompetensi:</span>
                        <span className="font-bold">{skema.units.length} Unit</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tempat Uji:</span>
                        <span className="font-bold truncate max-w-[150px]">{skema.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-50 dark:border-slate-800/80 mt-4 flex items-center justify-between">
                    <div>
                      <p className="text-[9px] text-slate-400 uppercase font-bold">Biaya Ujian</p>
                      <p className="text-sm font-black text-ipb-blue-600 dark:text-ipb-blue-400">
                        Rp {skema.fee.toLocaleString("id-ID")}
                      </p>
                    </div>
                    <button
                      onClick={() => setSelectedSkema(skema)}
                      className="px-4 py-2 bg-slate-50 hover:bg-ipb-blue-50 dark:bg-slate-800 hover:text-ipb-blue-600 dark:hover:text-ipb-blue-400 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-xl border border-slate-150 dark:border-slate-700 transition-colors cursor-pointer min-h-[38px] flex items-center justify-center"
                    >
                      Detail Skema
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-12 text-center space-y-4">
              <BookOpen className="w-12 h-12 text-slate-300 mx-auto" />
              <h4 className="text-sm font-bold text-slate-800 dark:text-white">Skema Tidak Ditemukan</h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Silakan ubah kriteria pencarian atau reset filter untuk melihat semua program sertifikasi yang tersedia.
              </p>
            </div>
          )}
        </div>

      </div>

      {/* DETAIL MODAL OVERLAY */}
      {selectedSkema && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100 dark:border-slate-800 animate-scale-up">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between sticky top-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md z-10">
              <div>
                <span className="text-[10px] font-bold text-ipb-blue-600 dark:text-ipb-blue-400 uppercase tracking-widest bg-ipb-blue-50 dark:bg-slate-800 px-2 py-1 rounded-md">
                  {selectedSkema.code}
                </span>
                <h3 className="text-lg font-extrabold text-slate-950 dark:text-white leading-tight mt-1">
                  {selectedSkema.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedSkema(null)}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-400 hover:text-slate-600 cursor-pointer w-10 h-10 flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              
              {/* Quick Info Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[9px] text-slate-400 uppercase font-bold">Biaya Pendaftaran</span>
                  <p className="text-xs font-black text-slate-800 dark:text-white mt-1">Rp {selectedSkema.fee.toLocaleString("id-ID")}</p>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[9px] text-slate-400 uppercase font-bold">Durasi Ujian</span>
                  <p className="text-xs font-black text-slate-800 dark:text-white mt-1">{selectedSkema.duration}</p>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[9px] text-slate-400 uppercase font-bold">Tempat Uji (TUK)</span>
                  <p className="text-xs font-black text-slate-800 dark:text-white mt-1 truncate">{selectedSkema.location}</p>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[9px] text-slate-400 uppercase font-bold">Sertifikat</span>
                  <p className="text-xs font-black text-slate-800 dark:text-white mt-1">Masa Berlaku 3 Th</p>
                </div>
              </div>

              {/* Unit Kompetensi */}
              <div className="space-y-3">
                <h4 className="text-sm font-extrabold text-slate-950 dark:text-white uppercase tracking-wide flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-ipb-blue-600" /> Unit Kompetensi Standar SKKNI
                </h4>
                <div className="border border-slate-150 dark:border-slate-850 rounded-2xl overflow-hidden">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-slate-850 text-slate-500 font-bold border-b border-slate-150 dark:border-slate-800">
                        <th className="p-3 w-1/3">Kode Unit</th>
                        <th className="p-3">Judul Unit Kompetensi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {selectedSkema.units.map((unit) => (
                        <tr key={unit.code} className="hover:bg-slate-50/50">
                          <td className="p-3 font-mono text-[10px] text-slate-400 font-bold">{unit.code}</td>
                          <td className="p-3 text-slate-750 dark:text-slate-300 font-semibold">{unit.title}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Persyaratan */}
              <div className="space-y-3">
                <h4 className="text-sm font-extrabold text-slate-950 dark:text-white uppercase tracking-wide flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-ipb-blue-600" /> Persyaratan Calon Asesi
                </h4>
                <ul className="space-y-2.5">
                  {selectedSkema.requirements.map((req, i) => (
                    <li key={i} className="flex gap-2.5 text-xs text-slate-650 dark:text-slate-350 leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-sv-green-500 flex-shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Dokumen yang Diperlukan */}
              <div className="space-y-3">
                <h4 className="text-sm font-extrabold text-slate-950 dark:text-white uppercase tracking-wide flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-ipb-blue-600" /> Kelengkapan Dokumen Unggah
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {selectedSkema.requiredDocs.map((doc, i) => (
                    <div key={i} className="flex items-center gap-2 p-2 bg-slate-50 dark:bg-slate-850 rounded-xl text-xs text-slate-650 dark:text-slate-350 border border-slate-100 dark:border-slate-800/55">
                      <span className="w-5 h-5 bg-ipb-blue-50 dark:bg-slate-800 text-ipb-blue-600 dark:text-ipb-blue-400 text-[10px] font-bold rounded-lg flex items-center justify-center flex-shrink-0">
                        {i + 1}
                      </span>
                      <span className="truncate">{doc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQ */}
              {selectedSkema.faq && selectedSkema.faq.length > 0 && (
                <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                  <h4 className="text-sm font-extrabold text-slate-950 dark:text-white uppercase tracking-wide flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-ipb-blue-600" /> FAQ Skema
                  </h4>
                  <div className="space-y-3">
                    {selectedSkema.faq.map((fq, i) => (
                      <div key={i} className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800 text-xs">
                        <p className="font-bold text-slate-800 dark:text-white mb-1">Q: {fq.q}</p>
                        <p className="text-slate-500 leading-relaxed">A: {fq.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3 bg-slate-50 dark:bg-slate-900/40">
              <button
                onClick={() => setSelectedSkema(null)}
                className="px-4 py-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 cursor-pointer min-h-[38px] flex items-center justify-center"
              >
                Kembali
              </button>
              <button
                onClick={() => {
                  setSelectedSkema(null);
                  onSelectSkemaForRegistration(selectedSkema);
                }}
                className="px-5 py-2.5 bg-ipb-blue-600 hover:bg-ipb-blue-750 text-white text-xs font-bold rounded-xl shadow-md shadow-ipb-blue-500/10 cursor-pointer hover:shadow-lg transition-all min-h-[38px] flex items-center justify-center"
              >
                Daftar Skema Ini
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
