# Kantor AI 3D — PT. Wira Hutama Multindo (General Trading)

Aplikasi pemantau real-time **7 Agen Virtual Akuisisi Leads B2B** untuk **PT. Wira Hutama Multindo — General Trading** (425+ Alat Laboratorium Teknik Sipil: Uji Tanah, Beton, Aspal, Agregat, Semen & Custom Alat) dalam tampilan diorama kantor 3D isometrik berbasis **Vite + Three.js**.

## Struktur 7 Agen Spesialis (`.agents/agents/`)
1. **Siti** (`siti.md`) — *Trend Researcher*: Pemetaan kontraktor jalan/jembatan, konsultan sipil, batching plant/AMP & lab kampus.
2. **Dina** (`dina.md`) — *Lead Scraper*: Pengumpulan kontak resmi Email, WhatsApp bisnis & nama PIC.
3. **Andi** (`andi.md`) — *Pre-sales / Tech Specialist*: Rekomendasi paket spesifikasi teknis alat lab WHM (ASTM/AASHTO/SNI).
4. **Maya** (`maya.md`) — *Tender & RAB/TKDN Analyst*: Pemantauan LPSE/e-Katalog & penyusunan draf RAB/KAK pengadaan.
5. **Rian** (`rian.md`) — *Outbound Strategist*: Penyusunan pesan penawaran personal Email & WhatsApp B2B.
6. **Fajar** (`fajar.md`) — *Follow-up & Kalibrasi Specialist*: Pengawalan follow-up (H+3/H+7), purna jual/kalibrasi & negosiasi quotation.
7. **Budi** (`budi.md`) — *Chief of Staff*: Koordinasi tim, sinkronisasi Google Sheet CRM, laporan harian & eskalasi keputusan Bos (`needs_approval: true`).

## Menjalankan Lokal & Deploy
```bash
npm install
npm run dev     # Server lokal (http://localhost:5173)
npm run build   # Build produksi ke folder dist/
```

Siap langsung di-deploy satu klik ke **Netlify** (`netlify.toml` sudah terkonfigurasi: build command `npm run build`, publish directory `dist`) atau **Vercel / Cloudflare Pages**.
