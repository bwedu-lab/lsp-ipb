import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateStatsSnapshot } from './stats.ts';

test('calculateStatsSnapshot uses approved registrations and filtered certificates', () => {
  const result = calculateStatsSnapshot({
    registrations: [
      { type: 'Mahasiswa', status: 'Disetujui', name: 'A' },
      { type: 'Mahasiswa', status: 'Terjadwal', name: 'A2' },
      { type: 'Mahasiswa', status: 'Selesai', name: 'A3' },
      { type: 'Mahasiswa', status: 'Menunggu Verifikasi', name: 'B' },
      { type: 'Umum', status: 'Disetujui', name: 'UMUM' },
    ],
    pengumumans: [
      { name: 'A', status: 'Kompeten' },
      { name: 'UMUM', status: 'Kompeten' },
    ],
    sertifikats: [
      { participantName: 'A' },
      { participantName: 'UMUM' },
      { participantName: 'C' },
    ],
    statsRecord: {
      baseAsesiCount: 2400,
      baseSertifikatCount: 2088,
      baseLulusCount: 2038,
      baseVisitors: 12450,
    }
  });

  assert.equal(result.approvedMahasiswaCount, 3);
  assert.equal(result.filteredSertifikatCount, 2);
  assert.equal(result.pendaftar, 2403);
  assert.equal(result.sertifikatTerbit, 2090);
  assert.equal(result.lulus, 2039);
  assert.equal(result.visitors, 12450);
});
