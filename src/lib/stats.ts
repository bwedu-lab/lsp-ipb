export interface StatsRecordLike {
  baseAsesiCount?: number | null;
  baseSertifikatCount?: number | null;
  baseLulusCount?: number | null;
  baseVisitors?: number | null;
}

export interface RegistrationLike {
  type?: string | null;
  status?: string | null;
  name?: string | null;
}

export interface SertifikatLike {
  participantName?: string | null;
  status?: string | null;
}

export interface PengumumanLike {
  name?: string | null;
  status?: string | null;
}

export interface CalculatedStatsResult {
  approvedMahasiswaCount: number;
  filteredSertifikatCount: number;
  lulusCount: number;
  pendaftar: number;
  sertifikatTerbit: number;
  visitors: number;
  lulus: number;
  sertifikatDiambil: number;
  sertifikatBelumDiambil: number;
  asesiSelesai: number;
  graduationRate: number;
}

export function calculateStatsSnapshot({
  registrations,
  pengumumans,
  sertifikats,
  statsRecord,
  actualVisitorCount = 0,
}: {
  registrations: RegistrationLike[];
  pengumumans: PengumumanLike[];
  sertifikats: SertifikatLike[];
  statsRecord?: StatsRecordLike | null;
  actualVisitorCount?: number;
}): CalculatedStatsResult {
  const baseAsesi = Number(statsRecord?.baseAsesiCount ?? 2400);
  const baseSertifikat = Number(statsRecord?.baseSertifikatCount ?? 2088);
  const baseLulus = Number(statsRecord?.baseLulusCount ?? 2038);
  const baseVisitors = Number(statsRecord?.baseVisitors ?? 12450);

  const approvedMahasiswaCount = registrations.filter((registration) => {
    return (
      registration.type === "Mahasiswa" &&
      (registration.status === "Disetujui" ||
        registration.status === "Terjadwal" ||
        registration.status === "Selesai")
    );
  }).length;

  const umumNames = new Set(
    registrations
      .filter((registration) => registration.type === "Umum")
      .map((registration) => registration.name)
  );

  const filteredSertifikats = sertifikats.filter((sertifikat) => {
    return !umumNames.has(sertifikat.participantName ?? "");
  });

  const filteredSertifikatCount = filteredSertifikats.length;
  const sertifikatDiambil = filteredSertifikats.filter((sertifikat) => sertifikat.status === "Sudah Diambil").length;
  const sertifikatBelumDiambil = filteredSertifikats.filter((sertifikat) => {
    return sertifikat.status === "Belum Diambil" || sertifikat.status === "Sudah Terbit";
  }).length;

  const filteredPengumumans = pengumumans.filter((pengumuman) => {
    return !umumNames.has(pengumuman.name ?? "");
  });

  const lulusCount = filteredPengumumans.filter((pengumuman) => {
    return pengumuman.status === "Lulus" || pengumuman.status === "Kompeten";
  }).length;

  const asesiSelesai = registrations.filter((registration) => registration.status === "Selesai").length;
  const graduationRate = asesiSelesai > 0 ? (lulusCount / asesiSelesai) * 100 : 0;

  return {
    approvedMahasiswaCount,
    filteredSertifikatCount,
    lulusCount,
    pendaftar: baseAsesi + approvedMahasiswaCount,
    sertifikatTerbit: baseSertifikat + filteredSertifikatCount,
    visitors: baseVisitors + actualVisitorCount,
    lulus: baseLulus + lulusCount,
    sertifikatDiambil: sertifikatDiambil,
    sertifikatBelumDiambil: sertifikatBelumDiambil,
    asesiSelesai,
    graduationRate,
  };
}
