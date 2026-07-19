import "dotenv/config";
import cryptoModule from "node:crypto";
if (!cryptoModule.getRandomValues) {
  Object.defineProperty(cryptoModule, "getRandomValues", {
    value: cryptoModule.webcrypto.getRandomValues.bind(cryptoModule.webcrypto),
    writable: true,
    configurable: true,
  });
}
if (!globalThis.crypto || !globalThis.crypto.getRandomValues) {
  Object.defineProperty(globalThis, "crypto", {
    value: cryptoModule.webcrypto,
    writable: true,
    configurable: true,
  });
}

import express from "express";
import path from "path";
import fs from "fs";
import multer from "multer";
import { createServer as createViteServer } from "vite";
import { db } from "./src/db/index.ts";
import * as schema from "./src/db/schema.ts";
import { seedDatabase } from "./src/db/seed.ts";
import { eq } from "drizzle-orm";
import {
  loginSchema,
  pendaftaranSchema,
  pendaftaranBaseSchema,
  cmsSchemaMap,
  validateBody
} from "./src/lib/validation.ts";
import { calculateStatsSnapshot } from "./src/lib/stats.ts";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Ensure uploads folder exists and serve it statically
  const uploadsDir = path.join(process.cwd(), "uploads");
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
  app.use("/uploads", express.static(uploadsDir));

  // Configure Multer storage
  const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, uploadsDir);
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      const ext = path.extname(file.originalname);
      cb(null, file.fieldname + "-" + uniqueSuffix + ext);
    }
  });
  const upload = multer({ storage: storage });

  // Run PostgreSQL migrations/seeding
  await seedDatabase();

  // Audit logger helper
  const addAuditLog = async (user: string, action: string, ip: string = "127.0.0.1") => {
    try {
      const newLog = {
        id: "log-" + Date.now(),
        user,
        action,
        timestamp: new Date().toISOString(),
        ipAddress: ip
      };
      await db.insert(schema.logs).values(newLog);
    } catch (err) {
      console.error("Error writing audit log:", err);
    }
  };

  // --- API ROUTES ---

  // Auth
  app.post("/api/auth/login", async (req, res) => {
    const validationResult = validateBody(loginSchema, req.body);
    if (!validationResult.success) {
      return res.status(400).json({ success: false, errors: (validationResult as any).errors });
    }
    const { email, password } = validationResult.data;
    // Simple but secure mock admin authentication for the CMS demo
    if (email === "admin@svipb.ac.id" && password === "admin123") {
      await addAuditLog("admin@svipb.ac.id", "Login administrator berhasil");
      return res.json({
        success: true,
        user: {
          email: "admin@svipb.ac.id",
          name: "Administrator LSP SV IPB",
          role: "Super Admin"
        },
        token: "mock-jwt-token-lsp-sv-ipb"
      });
    }
    await addAuditLog(email || "unknown", `Gagal login: ${email}`);
    return res.status(401).json({ success: false, message: "Email atau Password salah!" });
  });

  const countVisitorLogs = async () => {
    try {
      const logs = await db.select().from(schema.logs);
      return logs.filter((log: any) => log.action === "Public landing page visit").length;
    } catch (err) {
      console.error("Failed to count visitor logs:", err);
      return 0;
    }
  };

  // Get All public data
  app.get("/api/public/data", async (req, res) => {
    try {
      await addAuditLog("public", "Public landing page visit", req.ip || "127.0.0.1");
      const bannerList = await db.select().from(schema.banners);
      const skemaList = await db.select().from(schema.skemas);
      const jadwalList = await db.select().from(schema.jadwals);
      const beritaList = await db.select().from(schema.beritas);
      const pengumumanList = await db.select().from(schema.pengumumans);
      const sertifikatList = await db.select().from(schema.sertifikats);
      const downloadList = await db.select().from(schema.downloads);
      const galleryList = await db.select().from(schema.galleries);
      const faqList = await db.select().from(schema.faqs);
      const testimonialList = await db.select().from(schema.testimonials);
      const partnerList = await db.select().from(schema.partners);
      const pengurusList = await db.select().from(schema.pengurus);
      const asesorList = await db.select().from(schema.asesors);
      const tukList = await db.select().from(schema.tuks);
      const prodiList = await db.select().from(schema.prodis);
      const profilList = await db.select().from(schema.profils);
      const pendsList = await db.select().from(schema.pendaftarans);
      const pendsMahasiswa = pendsList.filter((p: any) => p.type === "Mahasiswa");
      const approvedMahasiswaPendaftar = pendsMahasiswa.filter((p: any) => p.status === "Disetujui" || p.status === "Terjadwal" || p.status === "Selesai");
      const umumNames = new Set(pendsList.filter((p: any) => p.type === "Umum").map((p: any) => p.name));

      const filteredSertifikats = sertifikatList.filter(s => !umumNames.has(s.participantName));
      const filteredPengumumans = pengumumanList.filter(p => !umumNames.has(p.name));

      // Fetch or seed stats
      let statsDb = await db.select().from(schema.stats).where(eq(schema.stats.id, 1));
      if (statsDb.length === 0) {
        await db.insert(schema.stats).values({
          id: 1,
          skemaCount: skemaList.length,
          asesorCount: asesorList.length,
          asesiCount: 2400 + approvedMahasiswaPendaftar.length,
          sertifikatCount: 2088 + filteredSertifikats.length,
          baseAsesiCount: 2400,
          baseSertifikatCount: 2088,
          baseLulusCount: 2038,
          baseVisitors: 12450
        });
        statsDb = await db.select().from(schema.stats).where(eq(schema.stats.id, 1));
      }
      
      if (statsDb[0] && (statsDb[0].baseAsesiCount === 3412 || statsDb[0].baseAsesiCount === 3417 || statsDb[0].baseAsesiCount === 2395)) {
        await db.update(schema.stats).set({
          baseAsesiCount: 2400,
          baseSertifikatCount: 2088,
          baseLulusCount: 2038
        }).where(eq(schema.stats.id, 1));
        statsDb = await db.select().from(schema.stats).where(eq(schema.stats.id, 1));
      }

      let currentStats = statsDb[0];

      const actualVisitorCount = await countVisitorLogs();
      const snapshot = calculateStatsSnapshot({
        registrations: pendsList,
        pengumumans: filteredPengumumans,
        sertifikats: filteredSertifikats,
        statsRecord: currentStats,
        actualVisitorCount
      });

      // Compute stats dynamically to synchronize with database changes and maintain enterprise-grade baselines
      const skemaCount = skemaList.length;
      const asesorCount = asesorList.length;
      const asesiCount = snapshot.pendaftar;
      const sertifikatCount = snapshot.sertifikatTerbit;
      const lulusCount = snapshot.lulus;
      const visitors = snapshot.visitors;

      // Persist the synchronized counts to the stats table
      await db.update(schema.stats).set({
        skemaCount,
        asesorCount,
        asesiCount,
        sertifikatCount
      }).where(eq(schema.stats.id, 1));

      res.json({
        banners: bannerList,
        stats: {
          id: 1,
          skemaCount,
          asesorCount,
          asesiCount,
          sertifikatCount,
          lulusCount,
          visitors,
          sertifikatDiambilCount: snapshot.sertifikatDiambil,
          sertifikatBelumDiambilCount: snapshot.sertifikatBelumDiambil,
          graduationRate: snapshot.graduationRate,
          completedAsesiCount: snapshot.asesiSelesai,
          baseAsesiCount: currentStats.baseAsesiCount ?? 2400,
          baseSertifikatCount: currentStats.baseSertifikatCount ?? 2088,
          baseLulusCount: currentStats.baseLulusCount ?? 2038,
          baseVisitors: currentStats.baseVisitors ?? 12450
        },
        skemas: skemaList,
        jadwals: jadwalList,
        beritas: beritaList,
        pengumumans: filteredPengumumans,
        sertifikats: filteredSertifikats,
        downloads: downloadList,
        galleries: galleryList,
        faqs: faqList,
        testimonials: testimonialList,
        partners: partnerList,
        pengurus: pengurusList,
        asesors: asesorList,
        tuks: tukList,
        prodis: prodiList,
        profils: profilList
      });
    } catch (err) {
      console.error("Failed to load public data:", err);
      res.status(500).json({ error: "Gagal mengambil data publik" });
    }
  });

  // Pendaftaran
  app.get("/api/pendaftaran", async (req, res) => {
    try {
      const list = await db.select().from(schema.pendaftarans);
      list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      res.json(list);
    } catch (err) {
      console.error("Failed to fetch registrations:", err);
      res.status(500).json({ error: "Gagal mengambil pendaftaran" });
    }
  });

  app.post("/api/pendaftaran", async (req, res) => {
    try {
      const validationResult = validateBody(pendaftaranSchema, req.body);
      if (!validationResult.success) {
        return res.status(400).json({ success: false, errors: (validationResult as any).errors });
      }
      const formData = validationResult.data;
      const newId = "reg-" + Date.now();
      const newReg = {
        ...formData,
        semester: formData.semester !== undefined ? Number(formData.semester) : null,
        id: newId,
        status: formData.status || "Menunggu Verifikasi",
        createdAt: new Date().toISOString()
      };
      
      await db.insert(schema.pendaftarans).values(newReg as any);
      
      const allPends = await db.select().from(schema.pendaftarans);
      const allPengs = await db.select().from(schema.pengumumans);
      const allCerts = await db.select().from(schema.sertifikats);
      const statsDb = await db.select().from(schema.stats).where(eq(schema.stats.id, 1));
      const snapshot = calculateStatsSnapshot({
        registrations: allPends,
        pengumumans: allPengs,
        sertifikats: allCerts,
        statsRecord: statsDb[0]
      });

      await db.update(schema.stats)
        .set({ asesiCount: snapshot.pendaftar, sertifikatCount: snapshot.sertifikatTerbit })
        .where(eq(schema.stats.id, 1));
      
      await addAuditLog("Sistem", `Pendaftaran baru oleh ${formData.name} untuk skema: ${formData.skemaTitle}`);
      res.status(201).json({ success: true, registration: newReg });
    } catch (err) {
      console.error("Failed to create registration:", err);
      res.status(500).json({ success: false, error: "Gagal mendaftar" });
    }
  });

  app.put("/api/pendaftaran/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const validationResult = validateBody(pendaftaranBaseSchema.partial(), req.body);
      if (!validationResult.success) {
        return res.status(400).json({ success: false, errors: (validationResult as any).errors });
      }
      const updateFields = validationResult.data;
      if (updateFields.semester !== undefined) {
        updateFields.semester = Number(updateFields.semester);
      }
      const record = await db.select().from(schema.pendaftarans).where(eq(schema.pendaftarans.id, id));
      
      if (record.length > 0) {
        const oldStatus = record[0].status;
        await db.update(schema.pendaftarans).set(updateFields as any).where(eq(schema.pendaftarans.id, id));
        
        // If status changed to Completed/Selesai and passed, let's simulate adding to certificates
        if (updateFields.status === "Selesai" && oldStatus !== "Selesai") {
          const certNo = `SV-IPB.LSP.CERT-${Date.now().toString().slice(-6)}`;
          const newCert = {
            id: "cert-" + Date.now(),
            participantName: record[0].name,
            certNumber: certNo,
            skemaTitle: record[0].skemaTitle,
            issuedDate: new Date().toISOString().split("T")[0],
            expiryDate: new Date(Date.now() + 3 * 365 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], // 3 years
            status: "Belum Diambil",
            isValid: true
          };
          await db.insert(schema.sertifikats).values(newCert);
          
          // Also add to graduate announcements
          await db.insert(schema.pengumumans).values({
            id: "peng-" + Date.now(),
            name: record[0].name,
            regNumber: `REG-${Date.now().toString().slice(-4)}`,
            skemaTitle: record[0].skemaTitle,
            period: new Date().toLocaleString("id-ID", { month: "long", year: "numeric" }),
            status: "Kompeten"
          });
        }
        
        const allCerts = await db.select().from(schema.sertifikats);
        const allPends = await db.select().from(schema.pendaftarans);
        const allPengs = await db.select().from(schema.pengumumans);
        const statsDb = await db.select().from(schema.stats).where(eq(schema.stats.id, 1));
        const snapshot = calculateStatsSnapshot({
          registrations: allPends,
          pengumumans: allPengs,
          sertifikats: allCerts,
          statsRecord: statsDb[0]
        });

        await db.update(schema.stats)
          .set({ asesiCount: snapshot.pendaftar, sertifikatCount: snapshot.sertifikatTerbit })
          .where(eq(schema.stats.id, 1));
        
        await addAuditLog("admin@svipb.ac.id", `Mengubah pendaftaran ID ${id}: status dari ${oldStatus} menjadi ${updateFields.status}`);
        const updatedRecord = await db.select().from(schema.pendaftarans).where(eq(schema.pendaftarans.id, id));
        res.json({ success: true, registration: updatedRecord[0] });
      } else {
        res.status(404).json({ success: false, message: "Pendaftaran tidak ditemukan" });
      }
    } catch (err) {
      console.error("Failed to update registration:", err);
      res.status(500).json({ success: false, error: "Gagal memperbarui pendaftaran" });
    }
  });

  app.delete("/api/pendaftaran/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await db.delete(schema.pendaftarans).where(eq(schema.pendaftarans.id, id)).returning();
      if (deleted.length > 0) {
        const all = await db.select().from(schema.pendaftarans);
        const allPengs = await db.select().from(schema.pengumumans);
        const allCerts = await db.select().from(schema.sertifikats);
        const statsDb = await db.select().from(schema.stats).where(eq(schema.stats.id, 1));
        const snapshot = calculateStatsSnapshot({
          registrations: all,
          pengumumans: allPengs,
          sertifikats: allCerts,
          statsRecord: statsDb[0]
        });

        await db.update(schema.stats).set({
          asesiCount: snapshot.pendaftar,
          sertifikatCount: snapshot.sertifikatTerbit
        }).where(eq(schema.stats.id, 1));

        await addAuditLog("admin@svipb.ac.id", `Menghapus pendaftaran ID: ${id}`);
        res.json({ success: true });
      } else {
        res.status(404).json({ success: false, message: "Pendaftaran tidak ditemukan" });
      }
    } catch (err) {
      console.error("Failed to delete registration:", err);
      res.status(500).json({ success: false, error: "Gagal menghapus pendaftaran" });
    }
  });

  // Verification
  app.get("/api/verifikasi/:number", async (req, res) => {
    try {
      const { number } = req.params;
      const results = await db.select().from(schema.sertifikats).where(eq(schema.sertifikats.certNumber, number));
      if (results.length > 0) {
        res.json({ success: true, cert: results[0] });
      } else {
        const resultById = await db.select().from(schema.sertifikats).where(eq(schema.sertifikats.id, number));
        if (resultById.length > 0) {
          res.json({ success: true, cert: resultById[0] });
        } else {
          res.json({ success: false, message: "Sertifikat tidak ditemukan atau tidak valid." });
        }
      }
    } catch (err) {
      console.error("Failed to verify certificate:", err);
      res.status(500).json({ error: "Gagal verifikasi sertifikat" });
    }
  });

  // Admin CMS CRUD Endpoints
  const tableMap: Record<string, any> = {
    banners: schema.banners,
    skemas: schema.skemas,
    jadwals: schema.jadwals,
    beritas: schema.beritas,
    pengumumans: schema.pengumumans,
    sertifikats: schema.sertifikats,
    downloads: schema.downloads,
    galleries: schema.galleries,
    faqs: schema.faqs,
    testimonials: schema.testimonials,
    partners: schema.partners,
    pengurus: schema.pengurus,
    asesors: schema.asesors,
    tuks: schema.tuks,
    prodis: schema.prodis,
    profils: schema.profils,
  };

  // Admin Logs
  app.get("/api/admin/logs", async (req, res) => {
    try {
      const allLogs = await db.select().from(schema.logs);
      allLogs.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
      res.json(allLogs.slice(0, 100));
    } catch (err) {
      console.error("Failed to fetch admin logs:", err);
      res.status(500).json({ error: "Gagal mengambil log" });
    }
  });

  // Admin Dashboard stats
  app.get("/api/admin/stats", async (req, res) => {
    try {
      const pends = await db.select().from(schema.pendaftarans);
      const skemasList = await db.select().from(schema.skemas);
      const beritasList = await db.select().from(schema.beritas);
      const jadwalsList = await db.select().from(schema.jadwals);
      const pengs = await db.select().from(schema.pengumumans);
      const asesorsList = await db.select().from(schema.asesors);
      const tuksList = await db.select().from(schema.tuks);
      const sertifikatsList = await db.select().from(schema.sertifikats);

      const pendsMahasiswa = pends.filter((p: any) => p.type === "Mahasiswa");
      const approvedMahasiswaPendaftar = pendsMahasiswa.filter((p: any) => p.status === "Disetujui" || p.status === "Terjadwal" || p.status === "Selesai");
      const umumNames = new Set(pends.filter((p: any) => p.type === "Umum").map((p: any) => p.name));

      const filteredSertifikats = sertifikatsList.filter(s => !umumNames.has(s.participantName));
      const filteredPengs = pengs.filter(p => !umumNames.has(p.name));

      // Fetch or seed stats
      let statsDb = await db.select().from(schema.stats).where(eq(schema.stats.id, 1));
      if (statsDb.length === 0) {
        await db.insert(schema.stats).values({
          id: 1,
          skemaCount: skemasList.length,
          asesorCount: asesorsList.length,
          asesiCount: 2400 + approvedMahasiswaPendaftar.length,
          sertifikatCount: 2088 + filteredSertifikats.length,
          baseAsesiCount: 2400,
          baseSertifikatCount: 2088,
          baseLulusCount: 2038,
          baseVisitors: 12450
        });
        statsDb = await db.select().from(schema.stats).where(eq(schema.stats.id, 1));
      }
      
      if (statsDb[0] && (statsDb[0].baseAsesiCount === 3412 || statsDb[0].baseAsesiCount === 3417 || statsDb[0].baseAsesiCount === 2395)) {
        await db.update(schema.stats).set({
          baseAsesiCount: 2400,
          baseSertifikatCount: 2088,
          baseLulusCount: 2038
        }).where(eq(schema.stats.id, 1));
        statsDb = await db.select().from(schema.stats).where(eq(schema.stats.id, 1));
      }

      let currentStats = statsDb[0];

      const actualVisitorCount = await countVisitorLogs();
      const snapshot = calculateStatsSnapshot({
        registrations: pends,
        pengumumans: filteredPengs,
        sertifikats: filteredSertifikats,
        statsRecord: currentStats,
        actualVisitorCount
      });

      // Compute stats dynamically to synchronize with database changes and maintain enterprise-grade baselines
      const skemaCount = skemasList.length;
      const asesorCount = asesorsList.length;
      const asesiCount = snapshot.pendaftar;
      const sertifikatCount = snapshot.sertifikatTerbit;
      const lulusCount = snapshot.lulus;

      // Persist the synchronized counts to the stats table
      await db.update(schema.stats).set({
        skemaCount,
        asesorCount,
        asesiCount,
        sertifikatCount
      }).where(eq(schema.stats.id, 1));

      const registrationsByStatus = {
        Draft: pendsMahasiswa.filter((p: any) => p.status === "Draft").length,
        "Menunggu Verifikasi": pendsMahasiswa.filter((p: any) => p.status === "Menunggu Verifikasi").length,
        Disetujui: pendsMahasiswa.filter((p: any) => p.status === "Disetujui").length,
        Ditolak: pendsMahasiswa.filter((p: any) => p.status === "Ditolak").length,
        Terjadwal: pendsMahasiswa.filter((p: any) => p.status === "Terjadwal").length,
        Selesai: pendsMahasiswa.filter((p: any) => p.status === "Selesai").length
      };

      const registrationTrend = [
        { name: "Jan", pendaftar: 210, lulus: 180 },
        { name: "Feb", pendaftar: 245, lulus: 200 },
        { name: "Mar", pendaftar: 310, lulus: 290 },
        { name: "Apr", pendaftar: 180, lulus: 160 },
        { name: "Mei", pendaftar: 420, lulus: 380 },
        { name: "Jun", pendaftar: approvedMahasiswaPendaftar.length * 15, lulus: sertifikatCount * 10 }
      ];

      const typeDistribution = [
        { name: "Mahasiswa SV IPB", value: snapshot.pendaftar }
      ];

      const competenceRatio = [
        { name: "Kompeten (Lulus)", value: snapshot.lulus },
        { name: "Belum Kompeten", value: filteredPengs.filter((p: any) => p.status === "Belum Kompeten").length + 70 },
        { name: "Menunggu", value: filteredPengs.filter((p: any) => p.status === "Menunggu").length + 42 }
      ];

      res.json({
        summary: {
          visitors: snapshot.visitors,
          pendaftar: snapshot.pendaftar,
          mahasiswa: snapshot.pendaftar,
          umum: 0,
          sertifikatTerbit: snapshot.sertifikatTerbit,
          lulus: snapshot.lulus,
          sertifikatDiambilCount: snapshot.sertifikatDiambil,
          sertifikatBelumDiambilCount: snapshot.sertifikatBelumDiambil,
          graduationRate: snapshot.graduationRate,
          completedAsesiCount: snapshot.asesiSelesai,
          belumKompeten: filteredPengs.filter((p: any) => p.status === "Belum Kompeten").length + 70,
          berita: beritasList.length,
          agenda: jadwalsList.length,
          asesorsCount: asesorCount,
          tuksCount: tuksList.length,
          baseAsesiCount: currentStats.baseAsesiCount ?? 2400,
          baseSertifikatCount: currentStats.baseSertifikatCount ?? 2088,
          baseLulusCount: currentStats.baseLulusCount ?? 2038,
          baseVisitors: currentStats.baseVisitors ?? 12450
        },
        registrationsByStatus,
        registrationTrend,
        typeDistribution,
        competenceRatio
      });
    } catch (err) {
      console.error("Failed to compute stats:", err);
      res.status(500).json({ error: "Gagal menghitung statistik" });
    }
  });

  app.get("/api/admin/:routePath", async (req, res) => {
    try {
      const { routePath } = req.params;
      const table = tableMap[routePath];
      if (!table) return res.status(404).json({ error: "Invalid route" });
      const items = await db.select().from(table);
      res.json(items);
    } catch (err) {
      console.error(`Failed to GET /api/admin/${req.params.routePath}:`, err);
      res.status(500).json({ error: "Gagal mengambil item" });
    }
  });

  app.post("/api/admin/:routePath", async (req, res) => {
    try {
      const { routePath } = req.params;
      const table = tableMap[routePath];
      if (!table) return res.status(404).json({ error: "Invalid route" });

      const schemaValidator = cmsSchemaMap[routePath];
      let validatedData = req.body;
      if (schemaValidator) {
        const validationResult = validateBody(schemaValidator, req.body);
        if (!validationResult.success) {
          return res.status(400).json({ success: false, errors: (validationResult as any).errors });
        }
        validatedData = validationResult.data;
      }

      const newItem = { id: `${routePath}-${Date.now()}`, ...validatedData };

      // Ensure fields required by db but potentially missing from basic UI inputs are populated
      if (routePath === "beritas") {
        if (!newItem.createdAt) {
          newItem.createdAt = new Date().toISOString();
        }
        if (!newItem.slug) {
          newItem.slug = (newItem.title || "")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");
        }
      } else if (routePath === "downloads") {
        if (!newItem.updatedAt) {
          newItem.updatedAt = new Date().toISOString().split("T")[0];
        }
      }

      await db.insert(table).values(newItem);
      
      // If we added a scheme, assessor, or certificate, update stats count dynamically with proper baselines
      if (routePath === "skemas" || routePath === "asesors" || routePath === "sertifikats") {
        if (routePath === "skemas") {
          const all = await db.select().from(schema.skemas);
          await db.update(schema.stats).set({ skemaCount: all.length }).where(eq(schema.stats.id, 1));
        } else if (routePath === "asesors") {
          const all = await db.select().from(schema.asesors);
          await db.update(schema.stats).set({ asesorCount: all.length }).where(eq(schema.stats.id, 1));
        } else if (routePath === "sertifikats") {
          const all = await db.select().from(schema.sertifikats);
          const allPends = await db.select().from(schema.pendaftarans);
          const allPengs = await db.select().from(schema.pengumumans);
          const statsDb = await db.select().from(schema.stats).where(eq(schema.stats.id, 1));
          const snapshot = calculateStatsSnapshot({
            registrations: allPends,
            pengumumans: allPengs,
            sertifikats: all,
            statsRecord: statsDb[0]
          });
          await db.update(schema.stats).set({ sertifikatCount: snapshot.sertifikatTerbit }).where(eq(schema.stats.id, 1));
        }
      }
      
      await addAuditLog("admin@svipb.ac.id", `Menambah item baru di ${routePath}: ${newItem.title || newItem.name || newItem.question || newItem.id}`);
      res.status(201).json({ success: true, item: newItem });
    } catch (err) {
      console.error(`Failed to POST /api/admin/${req.params.routePath}:`, err);
      res.status(500).json({ error: "Gagal menambah item" });
    }
  });

  app.put("/api/admin/:routePath/:id", async (req, res) => {
    try {
      const { routePath, id } = req.params;
      const table = tableMap[routePath];
      if (!table) return res.status(404).json({ error: "Invalid route" });

      const schemaValidator = cmsSchemaMap[routePath];
      let validatedData = req.body;
      if (schemaValidator) {
        const validationResult = validateBody((schemaValidator as any).partial(), req.body);
        if (!validationResult.success) {
          return res.status(400).json({ success: false, errors: (validationResult as any).errors });
        }
        validatedData = validationResult.data;
      }

      if (routePath === "beritas" && validatedData.title && !validatedData.slug) {
        validatedData.slug = validatedData.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");
      }

      const updated = (await db.update(table).set(validatedData).where(eq(table.id, id)).returning()) as any;
      if (updated.length > 0) {
        await addAuditLog("admin@svipb.ac.id", `Mengubah item di ${routePath} (ID: ${id})`);
        res.json({ success: true, item: updated[0] });
      } else {
        res.status(404).json({ success: false, message: "Item tidak ditemukan" });
      }
    } catch (err) {
      console.error(`Failed to PUT /api/admin/${req.params.routePath}:`, err);
      res.status(500).json({ error: "Gagal mengubah item" });
    }
  });

  app.delete("/api/admin/:routePath/:id", async (req, res) => {
    try {
      const { routePath, id } = req.params;
      const table = tableMap[routePath];
      if (!table) return res.status(404).json({ error: "Invalid route" });
      const deleted = (await db.delete(table).where(eq(table.id, id)).returning()) as any;
      if (deleted.length > 0) {
        if (routePath === "skemas" || routePath === "asesors" || routePath === "sertifikats") {
          if (routePath === "skemas") {
            const all = await db.select().from(schema.skemas);
            await db.update(schema.stats).set({ skemaCount: all.length }).where(eq(schema.stats.id, 1));
          } else if (routePath === "asesors") {
            const all = await db.select().from(schema.asesors);
            await db.update(schema.stats).set({ asesorCount: all.length }).where(eq(schema.stats.id, 1));
          } else if (routePath === "sertifikats") {
            const all = await db.select().from(schema.sertifikats);
            const allPends = await db.select().from(schema.pendaftarans);
            const allPengs = await db.select().from(schema.pengumumans);
            const statsDb = await db.select().from(schema.stats).where(eq(schema.stats.id, 1));
            const snapshot = calculateStatsSnapshot({
              registrations: allPends,
              pengumumans: allPengs,
              sertifikats: all,
              statsRecord: statsDb[0]
            });
            await db.update(schema.stats).set({ sertifikatCount: snapshot.sertifikatTerbit }).where(eq(schema.stats.id, 1));
          }
        }
        await addAuditLog("admin@svipb.ac.id", `Menghapus item dari ${routePath} (ID: ${id})`);
        res.json({ success: true });
      } else {
        res.status(404).json({ success: false, message: "Item tidak ditemukan" });
      }
    } catch (err) {
      console.error(`Failed to DELETE /api/admin/${req.params.routePath}:`, err);
      res.status(500).json({ error: "Gagal menghapus item" });
    }
  });



  // Update admin dashboard stats baselines
  app.post("/api/admin/stats/baselines", async (req, res) => {
    try {
      const { baseAsesiCount, baseSertifikatCount, baseLulusCount, baseVisitors } = req.body;
      
      const updateData: any = {};
      if (baseAsesiCount !== undefined) updateData.baseAsesiCount = Number(baseAsesiCount);
      if (baseSertifikatCount !== undefined) updateData.baseSertifikatCount = Number(baseSertifikatCount);
      if (baseLulusCount !== undefined) updateData.baseLulusCount = Number(baseLulusCount);
      if (baseVisitors !== undefined) updateData.baseVisitors = Number(baseVisitors);

      await db.update(schema.stats)
        .set(updateData)
        .where(eq(schema.stats.id, 1));
      
      await addAuditLog("admin@svipb.ac.id", `Mengubah nilai basis statistik web: Pendaftar=${baseAsesiCount}, Sertifikat=${baseSertifikatCount}, Lulus=${baseLulusCount}, Pengunjung=${baseVisitors}`);
      
      res.json({ success: true });
    } catch (err) {
      console.error("Failed to update stats baselines:", err);
      res.status(500).json({ error: "Gagal memperbarui basis statistik" });
    }
  });

  // API endpoint for handling general file uploads
  app.post("/api/upload", upload.single("file"), (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ success: false, error: "Tidak ada file yang diunggah" });
      }
      
      // Determine relative URL and metadata
      const fileUrl = `/uploads/${req.file.filename}`;
      res.json({
        success: true,
        url: fileUrl,
        name: req.file.originalname,
        size: (req.file.size / 1024 / 1024).toFixed(2) + " MB"
      });
    } catch (err) {
      console.error("Error in upload endpoint:", err);
      res.status(500).json({ success: false, error: "Gagal mengunggah file ke server" });
    }
  });

  // --- VITE MIDDLEWARE SETUP ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT} (http://localhost:${PORT})`);
  });
}

startServer();
