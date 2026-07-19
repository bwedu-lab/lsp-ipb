import { db } from "./index.ts";
import * as schema from "./schema.ts";
import { sql } from "drizzle-orm";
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
  seedLogs,
  seedProdis,
  seedProfils
} from "../mockData.ts";

export async function seedDatabase() {
  try {
    console.log("Checking if PostgreSQL database needs seeding...");

    // 1. Check & Seed Banners
    const bannerCountResult = await db.select({ count: sql<number>`count(*)` }).from(schema.banners);
    if (Number(bannerCountResult[0]?.count) === 0) {
      console.log("Seeding banners...");
      await db.insert(schema.banners).values(seedBanners);
    }

    // 2. Check & Seed Stats
    const statsCountResult = await db.select({ count: sql<number>`count(*)` }).from(schema.stats);
    if (Number(statsCountResult[0]?.count) === 0) {
      console.log("Seeding stats...");
      await db.insert(schema.stats).values({
        id: 1,
        skemaCount: seedStats.skemaCount,
        asesorCount: seedStats.asesorCount,
        asesiCount: seedStats.asesiCount,
        sertifikatCount: seedStats.sertifikatCount,
      });
    }

    // 3. Check & Seed Skemas
    const skemaCountResult = await db.select({ count: sql<number>`count(*)` }).from(schema.skemas);
    if (Number(skemaCountResult[0]?.count) === 0) {
      console.log("Seeding skemas...");
      await db.insert(schema.skemas).values(
        seedSkemas.map((s) => ({
          ...s,
          units: s.units || [],
          requirements: s.requirements || [],
          requiredDocs: s.requiredDocs || [],
          faq: s.faq || [],
        }))
      );
    }

    // 4. Check & Seed Jadwals
    const jadwalCountResult = await db.select({ count: sql<number>`count(*)` }).from(schema.jadwals);
    if (Number(jadwalCountResult[0]?.count) === 0) {
      console.log("Seeding jadwals...");
      await db.insert(schema.jadwals).values(
        seedJadwals.map((j) => ({
          ...j,
          assessors: j.assessors || [],
        }))
      );
    }

    // 5. Check & Seed Beritas
    const beritaCountResult = await db.select({ count: sql<number>`count(*)` }).from(schema.beritas);
    if (Number(beritaCountResult[0]?.count) === 0) {
      console.log("Seeding beritas...");
      await db.insert(schema.beritas).values(
        seedBeritas.map((b) => ({
          ...b,
          tags: b.tags || [],
        }))
      );
    }

    // 6. Check & Seed Pengumumans
    const pengumumanCountResult = await db.select({ count: sql<number>`count(*)` }).from(schema.pengumumans);
    if (Number(pengumumanCountResult[0]?.count) === 0) {
      console.log("Seeding pengumumans...");
      await db.insert(schema.pengumumans).values(seedPengumumans);
    }

    // 7. Check & Seed Sertifikats
    const certCountResult = await db.select({ count: sql<number>`count(*)` }).from(schema.sertifikats);
    if (Number(certCountResult[0]?.count) === 0) {
      console.log("Seeding sertifikats...");
      await db.insert(schema.sertifikats).values(seedSertifikats);
    }

    // 8. Check & Seed Downloads
    const downloadCountResult = await db.select({ count: sql<number>`count(*)` }).from(schema.downloads);
    if (Number(downloadCountResult[0]?.count) === 0) {
      console.log("Seeding downloads...");
      await db.insert(schema.downloads).values(seedDownloads);
    }

    // 9. Check & Seed Galleries
    const galleryCountResult = await db.select({ count: sql<number>`count(*)` }).from(schema.galleries);
    if (Number(galleryCountResult[0]?.count) === 0) {
      console.log("Seeding galleries...");
      await db.insert(schema.galleries).values(seedGalleries);
    }

    // 10. Check & Seed FAQs
    const faqCountResult = await db.select({ count: sql<number>`count(*)` }).from(schema.faqs);
    if (Number(faqCountResult[0]?.count) === 0) {
      console.log("Seeding faqs...");
      await db.insert(schema.faqs).values(seedFaqs);
    }

    // 11. Check & Seed Testimonials
    const testCountResult = await db.select({ count: sql<number>`count(*)` }).from(schema.testimonials);
    if (Number(testCountResult[0]?.count) === 0) {
      console.log("Seeding testimonials...");
      await db.insert(schema.testimonials).values(seedTestimonials);
    }

    // 12. Check & Seed Partners
    const partnerCountResult = await db.select({ count: sql<number>`count(*)` }).from(schema.partners);
    if (Number(partnerCountResult[0]?.count) === 0) {
      console.log("Seeding partners...");
      await db.insert(schema.partners).values(seedPartners);
    }

    // 13. Check & Seed Pengurus
    const pengurusCountResult = await db.select({ count: sql<number>`count(*)` }).from(schema.pengurus);
    if (Number(pengurusCountResult[0]?.count) === 0) {
      console.log("Seeding pengurus...");
      await db.insert(schema.pengurus).values(seedPengurus);
    }

    // 14. Check & Seed Asesors
    const asesorCountResult = await db.select({ count: sql<number>`count(*)` }).from(schema.asesors);
    if (Number(asesorCountResult[0]?.count) === 0) {
      console.log("Seeding asesors...");
      await db.insert(schema.asesors).values(
        seedAsesors.map((a) => ({
          ...a,
          fields: a.fields || [],
        }))
      );
    }

    // 15. Check & Seed Tuks
    const tukCountResult = await db.select({ count: sql<number>`count(*)` }).from(schema.tuks);
    if (Number(tukCountResult[0]?.count) === 0) {
      console.log("Seeding tuks...");
      await db.insert(schema.tuks).values(seedTuks);
    }

    // 16. Check & Seed Pendaftarans
    const regCountResult = await db.select({ count: sql<number>`count(*)` }).from(schema.pendaftarans);
    if (Number(regCountResult[0]?.count) === 0) {
      console.log("Seeding pendaftarans...");
      await db.insert(schema.pendaftarans).values(
        seedPendaftarans.map((p) => ({
          ...p,
          semester: p.semester || null,
        }))
      );
    }

    // 17. Check & Seed Logs
    const logCountResult = await db.select({ count: sql<number>`count(*)` }).from(schema.logs);
    if (Number(logCountResult[0]?.count) === 0) {
      console.log("Seeding logs...");
      await db.insert(schema.logs).values(seedLogs);
    }

    // 18. Check & Seed Prodis
    const prodiCountResult = await db.select({ count: sql<number>`count(*)` }).from(schema.prodis);
    if (Number(prodiCountResult[0]?.count) === 0) {
      console.log("Seeding prodis...");
      await db.insert(schema.prodis).values(seedProdis);
    }

    // 19. Check & Seed Profils
    const profilCountResult = await db.select({ count: sql<number>`count(*)` }).from(schema.profils);
    if (Number(profilCountResult[0]?.count) === 0) {
      console.log("Seeding profils...");
      await db.insert(schema.profils).values(seedProfils);
    }

    console.log("PostgreSQL database seeding completed successfully.");
  } catch (err) {
    console.error("Failed to seed PostgreSQL database:", err);
  }
}
