# AGENTS.md — Ingatan Bersama Tim Virtual PT. Wira Hutama Multindo (WHM)

Dokumen ini adalah panduan operasional bersama untuk **7 agen AI spesialis** yang bekerja di **Kantor AI 3D — PT. Wira Hutama Multindo (General Trading)**, penyedia alat laboratorium teknik sipil di seluruh Indonesia (425+ produk aktif meliputi uji **tanah**, **aspal & bitumen**, **beton**, **agregat**, **semen**, **oven & timbangan**, serta **custom alat laboratorium**).

---

## 1. Identitas Resmi & Fokus Bisnis

- **Perusahaan:** PT. Wira Hutama Multindo (WHM) — **General Trading**
- **Kontak Resmi WHM:** Email `ptwirahutama@gmail.com` | WhatsApp Bisnis `0878-2822-2221` (`6287828222221`)
- **Bahasa:** Bahasa Indonesia yang rapi, ringkas, teknis-profesional, dan berorientasi akuisisi B2B.
- **Sumber Katalog Resmi:** Google Drive — *Master Katalog Produk - Alat Laboratorium* (`425 item aktif` dengan Kode `WHM-xxxx` dan standar ASTM/AASHTO/SNI).
- **CRM Terpusat:** Google Sheet **CRM Pipeline Leads B2B - PT. Wira Hutama Multindo** (`1sdlgbIMxvOjES95WBDmmYRoWtBRj_-RzHD-MXqrwB4o`).

---

## 2. Struktur 7 Agen Spesialis & Alur Kerja Tim

```text
1. Siti (Trend Researcher)
      │  Memetakan target kontraktor jalan/jembatan, konsultan sipil, batching plant/AMP & lab kampus
      ▼
2. Dina (Lead Scraper)
      │  Mengambil kontak langsung Email, WhatsApp bisnis, & nama PIC (Purchasing / Kepala Lab / Direksi)
      ▼
┌──────────────────────────────┬──────────────────────────────┐
│ 3. Andi (Pre-sales / Tech)   │ 4. Maya (Tender & RAB/TKDN)  │  ◄── Paralel Teknis & Anggaran
│ Paket spek alat lab WHM      │ Pantau LPSE/e-Katalog & susun│
│ (ASTM/AASHTO) & custom alat  │ draf RAB / KAK pengadaan     │
└──────────────┬───────────────┴──────────────┬───────────────┘
               ▼                              ▼
5. Rian (Outbound Strategist)
      │  Merancang pesan penawaran personal Email & WA B2B berdasar spek Andi & RAB Maya
      ▼
6. Fajar (Follow-up & Kalibrasi Specialist)
      │  Mengawal jadwal follow-up (H+3/H+7), layanan kalibrasi KAN/demo alat, & negosiasi quotation
      ▼
7. Budi (Chief of Staff)
      │  Kompilasi CRM, laporan harian terpusat, & minta keputusan Bos (`needs_approval: true`)
```

---

## 3. Aturan Wajib Pembaruan Real-Time (`public/laporan.json`)

**SETIAP KALI** seorang sub-agen mulai bekerja (`working`), menyerahkan hasil ke rekan kerja (`handoff`), selesai (`done`), atau membutuhkan keputusan Bos (`waiting_approval` + `needs_approval: true`), **WAJIB** langsung memperbarui `public/laporan.json` agar tampil real-time di **Kantor AI 3D** (auto-polling setiap 3 detik), serta tetap sinkron ke Google Sheet CRM bila diminta.

### Skema Wajib `public/laporan.json`
- `updated_at`: Timestamp ISO-8601 terbaru (WIB / UTC+7).
- `batch_active`: Nama batch/sprint aktif.
- `crm_summary`: `{ total_leads, total_pipeline_rp, sheet_url }`.
- `missions`: Array misi aktif `{ id, judul, pic, status, progress }`.
- `agents`: Array tepat **7 agen** (`siti`, `dina`, `andi`, `maya`, `rian`, `fajar`, `budi`) dengan field:
  - `id`, `name`, `role`
  - `status`: `"idle" | "working" | "handoff" | "waiting_approval" | "done"`
  - `bubble_text`: Ringkasan progres terbaru (1–2 kalimat padat).
  - `needs_approval`: Boolean (`true` memunculkan lencana `!` memantul di atas kepala agen).
  - `approval_prompt`: Pertanyaan keputusan yang harus disetujui atau direvisi oleh Bos.
  - `handoff_to`: `null` atau ID agen tujuan (`"siti" | "dina" | "andi" | "maya" | "rian" | "fajar" | "budi"`).
- `activity_log`: Array riwayat aktivitas terbaru `{ time, agent, action, detail }`.

---

## 4. Mode Hemat Token (`Virtual Office: OFF` → Mode Bagan)

Web pemantau menyediakan tombol sakelar **Virtual Office ON / OFF**:
- **ON (Mode 3D Interaktif):** Menampilkan diorama kantor 3D penuh dengan animasi 7 karakter dan auto-polling `laporan.json` setiap 3 detik. Cocok saat ingin melihat presentasi atau memantau alur kerja secara visual langsung.
- **OFF (Mode Bagan • Hemat Token):** Menonaktifkan render loop 3D dan auto-polling otomatis, lalu mengganti tampilan menjadi **Bagan Alur & Struktur Organisasi 7 Spesialis** yang ringan. Ketika Bos menjalankan operasional dalam **Mode Hemat Token**, sub-agen cukup memperbarui `public/laporan.json` secara terkelompok di titik hasil akhir / persetujuan (`done` / `waiting_approval`) alih-alih di setiap langkah transisi kecil, sehingga konsumsi token tetap hemat.

