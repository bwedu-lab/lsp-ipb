import { Award, ShieldAlert, CheckCircle2, MapPin, Building, GraduationCap, Network } from "lucide-react";
import { Pengurus, Asesor, TUK, Profil } from "../types";

interface ProfilViewProps {
  activeSection: string; // e.g. "profil-tentang", "profil-visimisi", etc.
  pengurus: Pengurus[];
  asesors: Asesor[];
  tuks: TUK[];
  profil: Profil | null | undefined;
}

export default function ProfilView({
  activeSection,
  pengurus,
  asesors,
  tuks,
  profil
}: ProfilViewProps) {
  
  return (
    <div id="profil-view" className="space-y-16">
      
      {/* 1. TENTANG LSP VIEW */}
      {activeSection === "profil-tentang" && (
        <section id="about-details" className="space-y-10 animate-fade-in">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-extrabold text-ipb-blue-600 dark:text-ipb-blue-400 uppercase tracking-widest bg-ipb-blue-50 dark:bg-slate-800 px-3 py-1.5 rounded-md">
              Profil Kelembagaan
            </span>
            <h2 className="text-3xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              {profil?.aboutTitle || "Tentang LSP VOKASI IPB"}
            </h2>
            <div className="h-1 w-12 bg-ipb-blue-600 mx-auto rounded"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-950 dark:text-white leading-tight">
                {profil?.aboutSubtitle || "Menghubungkan Kurikulum Akademik dengan Standar Kompetensi Nasional BNSP"}
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                {profil?.aboutContent1 || "Lembaga Sertifikasi Profesi VOKASI IPB (LSP VOKASI IPB) didirikan sebagai respon nyata atas tuntutan dunia industri akan lulusan pendidikan tinggi vokasi yang kompeten dan terstandardisasi. Kami merupakan LSP Pihak Kesatu (LSP-P1) berlisensi resmi dari Badan Nasional Sertifikasi Profesi (BNSP)."}
              </p>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                {profil?.aboutContent2 || "Fokus utama kami adalah menyelenggarakan asesmen kompetensi yang objektif dan independen bagi mahasiswa Sekolah Vokasi IPB, serta mitra umum strategis. Sertifikat kompetensi yang diterbitkan merupakan pengakuan legal nasional bahwa pemegangnya terampil dan siap kerja langsung di industrinya."}
              </p>
              <div className="grid grid-cols-2 gap-6 bg-slate-100/60 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-150 dark:border-slate-800">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase">Lisensi BNSP</h4>
                  <p className="text-sm font-extrabold text-slate-800 dark:text-slate-200 mt-1">{profil?.licenceNumber || "BNSP-LSP-2045-ID"}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase">Mulai Operasional</h4>
                  <p className="text-sm font-extrabold text-slate-800 dark:text-slate-200 mt-1">{profil?.operationalYear || "Sejak Tahun 2018"}</p>
                </div>
              </div>
            </div>
            <div>
              <img
                src={profil?.imageUrl || "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800&auto=format&fit=crop"}
                alt="Tentang LSP SV IPB"
                referrerPolicy="no-referrer"
                className="w-full h-[380px] object-cover rounded-3xl shadow-lg"
              />
            </div>
          </div>
        </section>
      )}

      {/* 2. VISI & MISI VIEW */}
      {activeSection === "profil-visimisi" && (
        <section id="visimisi-details" className="space-y-12 animate-fade-in">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-extrabold text-ipb-blue-600 dark:text-ipb-blue-400 uppercase tracking-widest bg-ipb-blue-50 dark:bg-slate-800 px-3 py-1.5 rounded-md">
              Arah Strategis
            </span>
            <h2 className="text-3xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              Visi, Misi, & Sasaran Mutu
            </h2>
            <div className="h-1 w-12 bg-ipb-blue-600 mx-auto rounded"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Visi Block */}
            <div className="bg-gradient-to-tr from-ipb-blue-600 to-ipb-blue-800 text-white p-8 rounded-3xl shadow-xl flex flex-col justify-between">
              <div>
                <Award className="w-12 h-12 text-sv-green-400 mb-6" />
                <h3 className="text-xl font-extrabold mb-4 uppercase tracking-wider">Visi Lembaga</h3>
                <p className="text-sm leading-relaxed text-slate-100 font-medium italic">
                  &ldquo;{profil?.vision || "Menjadi Lembaga Sertifikasi Profesi Pihak Kesatu yang unggul, berstandar nasional dan global dalam menjamin kompetensi lulusan pendidikan tinggi vokasi yang adaptif, terampil, berkarakter, dan berjiwa wirausaha."}&rdquo;
                </p>
              </div>
              <div className="pt-8 border-t border-white/10 text-xs text-slate-300">
                SV IPB - Membangun Kompetensi, Menghasilkan Profesional.
              </div>
            </div>

            {/* Misi Block */}
            <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-8 rounded-3xl shadow-sm space-y-6">
              <h3 className="text-xl font-extrabold text-slate-950 dark:text-white uppercase tracking-wider">Misi Utama Kami</h3>
              <ul className="space-y-4">
                {(profil?.missions && profil.missions.length > 0 ? profil.missions : [
                  "Menyelenggarakan sertifikasi kompetensi kerja berstandar SKKNI secara objektif, transparan, kredibel, dan akuntabel.",
                  "Mengembangkan skema kompetensi inovatif yang selaras dengan perkembangan teknologi modern dan kebutuhan pasar industri.",
                  "Meningkatkan kualitas Tempat Uji Kompetensi (TUK) serta kualitas roster Asesor bersertifikasi lisensi resmi BNSP.",
                  "Membangun kerja sama strategis yang kuat dengan kementerian, BNSP, Kadin, asosiasi industri, dan para pemangku kepentingan."
                ]).map((item, index) => (
                  <li key={index} className="flex gap-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 text-ipb-blue-600 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* 3. ORGANISASI & PENGURUS VIEW */}
      {activeSection === "profil-organisasi" && (
        <section id="organisasi-details" className="space-y-12 animate-fade-in">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-extrabold text-ipb-blue-600 dark:text-ipb-blue-400 uppercase tracking-widest bg-ipb-blue-50 dark:bg-slate-800 px-3 py-1.5 rounded-md">
              Struktur Kepengurusan
            </span>
            <h2 className="text-3xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              Organisasi & Dewan Pengurus
            </h2>
            <div className="h-1 w-12 bg-ipb-blue-600 mx-auto rounded"></div>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Dikelola secara profesional oleh pimpinan Sekolah Vokasi IPB dan dibantu jajaran teknis fungsional bersertifikat.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...pengurus].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0)).map((p) => (
              <div
                key={p.id}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-3xl shadow-sm text-center flex flex-col items-center gap-4 group hover:shadow-lg transition-all"
              >
                <div className="relative overflow-hidden w-28 h-28 rounded-full border-4 border-slate-50 dark:border-slate-800 shadow-md">
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform"
                  />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-950 dark:text-white leading-tight">
                    {p.name}
                  </h4>
                  <p className="text-xs text-ipb-blue-600 dark:text-ipb-blue-400 font-bold uppercase mt-1">{p.role}</p>
                  <p className="text-[10px] text-slate-400 mt-2 font-medium">LSP VOKASI IPB</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. ASESOR & TUK VIEW */}
      {activeSection === "profil-asesor-tuk" && (
        <section id="asesor-tuk-details" className="space-y-16 animate-fade-in">
          
          {/* ASESOR ROSTER */}
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-extrabold text-ipb-blue-600 dark:text-ipb-blue-400 uppercase tracking-widest bg-ipb-blue-50 dark:bg-slate-800 px-3 py-1.5 rounded-md">
                Tim Evaluator
              </span>
              <h2 className="text-2xl font-extrabold text-slate-950 dark:text-white tracking-tight">
                Asesor Kompetensi Bersertifikat BNSP
              </h2>
              <div className="h-1 w-12 bg-ipb-blue-600 mx-auto rounded"></div>
              <p className="text-xs text-slate-500">
                Kami didukung oleh dosen penguji berpengalaman yang memiliki lisensi asesor kompetensi resmi dari BNSP.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {asesors.map((as) => (
                <div
                  key={as.id}
                  className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-3xl shadow-sm flex items-start gap-4"
                >
                  <img
                    src={as.imageUrl}
                    alt={as.name}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-2xl object-cover border border-slate-100 dark:border-slate-800 shadow-inner flex-shrink-0"
                  />
                  <div className="space-y-1">
                    <h4 className="text-sm font-extrabold text-slate-950 dark:text-white leading-tight">
                      {as.name}
                    </h4>
                    <p className="text-[10px] text-slate-400 font-mono font-bold">{as.regNumber}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {as.fields.map((f, i) => (
                        <span key={i} className="px-2 py-0.5 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-bold rounded-md">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PLACE OF ASSESSMENT (TUK) */}
          <div className="space-y-8 pt-8 border-t border-slate-150 dark:border-slate-800/80">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-extrabold text-ipb-blue-600 dark:text-ipb-blue-400 uppercase tracking-widest bg-ipb-blue-50 dark:bg-slate-800 px-3 py-1.5 rounded-md">
                Laboratorium Uji
              </span>
              <h2 className="text-2xl font-extrabold text-slate-950 dark:text-white tracking-tight">
                Tempat Uji Kompetensi (TUK) Terverifikasi
              </h2>
              <div className="h-1 w-12 bg-ipb-blue-600 mx-auto rounded"></div>
              <p className="text-xs text-slate-500">
                Tempat pelaksanaan ujian luring yang bersih, terawat, dan dilengkapi spesifikasi hardware-software standar industri.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {tuks.map((tuk) => (
                <div
                  key={tuk.id}
                  className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between"
                >
                  <img
                    src={tuk.imageUrl}
                    alt={tuk.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-44 object-cover object-center"
                  />
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="px-2.5 py-0.5 bg-sv-green-50 dark:bg-slate-800 text-sv-green-600 dark:text-sv-green-400 text-[10px] font-bold rounded-md uppercase">
                          TUK {tuk.type}
                        </span>
                        <span className="text-xs text-slate-400 font-bold">Kapasitas: {tuk.capacity} Kursi</span>
                      </div>
                      <h4 className="text-sm font-extrabold text-slate-950 dark:text-white leading-tight mb-2">
                        {tuk.name}
                      </h4>
                    </div>
                    <p className="text-xs text-slate-500 flex items-start gap-1.5 pt-3 border-t border-slate-50 dark:border-slate-800 mt-3">
                      <MapPin className="w-4 h-4 text-ipb-blue-500 flex-shrink-0 mt-0.5" />
                      <span>{tuk.address}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </section>
      )}

      {/* 5. KODE ETIK & MAKLUMAT VIEW */}
      {activeSection === "profil-legal" && (
        <section id="legal-details" className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
          
          <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-8 rounded-3xl shadow-sm space-y-6">
            <h3 className="text-xl font-extrabold text-slate-950 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <ShieldAlert className="w-6 h-6 text-ipb-blue-600" /> {profil?.ethicsTitle || "Kode Etik Asesi & Asesor"}
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              {profil?.ethicsDescription || "Seluruh pelaksanaan uji kompetensi di bawah pengawasan LSP VOKASI IPB mengikat Asesor dan Asesi dalam komitmen moral yang ketat, antara lain:"}
            </p>
            <ul className="space-y-3">
              {(profil?.ethicsPoints && profil.ethicsPoints.length > 0 ? profil.ethicsPoints : [
                "Asesor bertindak objektif, jujur, dan menjamin kerahasiaan materi uji kompetensi.",
                "Asesor dilarang menerima gratifikasi dalam bentuk apapun yang memengaruhi penilaian.",
                "Asesi wajib mematuhi seluruh tata tertib ujian dan dilarang keras melakukan plagiarisme.",
                "Setiap indikasi kecurangan akan berakibat pembatalan status kelulusan kompetensi kerja secara absolut."
              ]).map((item, i) => (
                <li key={i} className="flex gap-2.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  <span className="text-ipb-blue-600 font-bold">{i+1}.</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-8 rounded-3xl shadow-sm space-y-6">
            <h3 className="text-xl font-extrabold text-slate-950 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Award className="w-6 h-6 text-ipb-blue-600" /> {profil?.promiseTitle || "Maklumat Pelayanan"}
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed italic">
              &ldquo;{profil?.promiseQuotes || "Kami pimpinan dan seluruh staf pengelola LSP VOKASI IPB menyatakan sanggup menyelenggarakan pelayanan asesmen kompetensi yang bermutu tinggi, ramah, adil, transparan, dan berkeadilan sesuai ketentuan BNSP."}&rdquo;
            </p>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              {profil?.promiseDescription || "Kami menetapkan Standar Layanan Administrasi (SLA) demi kenyamanan Anda:"}
            </p>
            <ul className="space-y-3.5 text-xs text-slate-600 dark:text-slate-300">
              {(profil?.promiseSlaPoints && profil.promiseSlaPoints.length > 0 ? profil.promiseSlaPoints : [
                { label: "Verifikasi Dokumen Pendaftaran", value: "Maksimal 3 Hari Kerja" },
                { label: "Penerbitan Hasil Rapat Pleno Kelulusan", value: "Maksimal 7 Hari Kerja" },
                { label: "Penanganan Pengaduan / Keluhan", value: "Tanggapan Awal 24 Jam Kerja" }
              ]).map((item, i, arr) => (
                <li key={i} className={`flex justify-between pb-2 ${i < arr.length - 1 ? "border-b border-slate-50 dark:border-slate-800/80" : ""}`}>
                  <span>{item.label}:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{item.value}</span>
                </li>
              ))}
            </ul>
          </div>

        </section>
      )}

    </div>
  );
}
