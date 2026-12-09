# Portofolio Interaktif — Bagas Nesher Rehuel

Aplikasi web portofolio interaktif yang dibangun menggunakan **React**, **TypeScript**, dan **Tailwind CSS** (dengan alur kerja **Vite** dan **Bun**). Dirancang untuk mempresentasikan studi kasus pengembangan perangkat lunak, integrasi AI, pemodelan data kuantitatif, serta pengalaman akademik menjelang periode magang **Januari – Juni 2027**.

---

## Struktur Proyek

```text
portfolio-web/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── main.tsx
    ├── index.css
    ├── App.tsx                           # Root layout, navigasi, & state orchestrator
    ├── types/
    │   └── portofolio.ts                 # Kontrak tipe data profil, proyek, arsitektur, & pengalaman
    ├── data/
    │   ├── profile.ts                    # Biodata, keahlian teknis, & ketersediaan magang
    │   ├── project.ts                    # Data studi kasus proyek (status draft & final)
    │   ├── architecture.ts               # Definisi node simulasi mode normal vs offline/fallback
    │   └── experience.ts                 # Riwayat asisten dosen & asisten praktikum kampus
    ├── utils/
    │   ├── filterProject.ts              # Logika filter kategori peran, pencarian, & hitung badge
    │   ├── architectureHelpers.ts        # Pemetaan status & ringkasan node per mode eksekusi
    │   └── index.ts                      # Barrel export utilitas
    └── components/
        └── interactive/
            ├── ProjectFilterBar.tsx      # Kontrol filter peran, pencarian, & toggle draft
            ├── ProjectDetailModal.tsx    # Modal detail masalah, solusi, metrik, & tech stack
            └── ArchitectureSwitcher.tsx  # Simulator interaktif alur sistem online vs offline
```

---

## Cara Menjalankan di Lokal

Pastikan **Bun** sudah terpasang di sistem Anda, lalu jalankan perintah berikut di terminal:

```bash
# 1. Instal dependensi
bun install

# 2. Jalankan server pengembangan (HMR)
bun run dev

# 3. Validasi tipe data TypeScript tanpa build
bunx tsc --noEmit

# 4. Build versi produksi
bun run build
```

---

## Kelebihan Web Ini

1. **Pemisahan Data, Logika, dan Antarmuka (Type-Safe)**
   Seluruh struktur data dikunci melalui kontrak tipe di `src/types/portofolio.ts`. Penambahan studi kasus baru atau pembaruan metrik cukup dilakukan di folder `src/data/` tanpa perlu mengubah kode komponen UI.
2. **Simulator Arsitektur Interaktif**
   Melalui `ArchitectureSwitcher`, perekrut dapat beralih secara langsung antara **Mode Normal (Online)** dan **Mode Offline / Fallback** untuk melihat perubahan status tiap lapisan sistem (aktif, siaga, terbatas, atau dilewati) pada studi kasus AKAL.
3. **Penyaringan Multi-Peran & Manajemen Status Draft**
   Mendukung filter lintas peran (`Frontend`, `AI Integration`, `Data & Modeling`), pencarian kata kunci *real-time*, serta mekanisme penandaan `draft` vs `final` agar proyek yang masih disusun tetap terdokumentasi rapi.
4. **Performa Ringan Tanpa Dependensi Berat**
   Dibangun murni dengan React, TypeScript, dan Tailwind CSS tanpa library UI atau ikon eksternal yang membebani ukuran *bundle*.

---

## Kekurangan & Hal yang Masih Kurang

1. **Tautan Kontak & Repository Masih Berupa Placeholder**
   URL GitHub, LinkedIn, dan alamat email pada `src/data/profile.ts` masih menggunakan contoh bawaan. Selain itu, properti `links` (`repoUrl`, `liveUrl`, `documentationUrl`) pada item proyek di `src/data/project.ts` belum diisi.
2. **Satu Studi Kasus Masih Berstatus Draft**
   Proyek *Pemodelan Sistem Antrian & Fulfilment Dapur* (Riset Operasi) masih ditandai `'draft'` dan belum memuat parameter hasil perhitungan antrian secara lengkap.
3. **Cakupan Simulasi Arsitektur Baru Satu Proyek**
   File `src/data/architecture.ts` saat ini baru memvisualisasikan alur evaluasi hybrid milik **AKAL**, sedangkan alur *local-first* dan integrasi *dual-provider* (Gemini + Groq) pada **ProposalArena** belum ditambahkan.
4. **Belum Ada Aset Visual / Screenshot Antarmuka Proyek**
   Kartu proyek dan `ProjectDetailModal` baru menyajikan deskripsi teks serta kartu metrik tanpa tangkapan layar antarmuka aplikasi asli.
5. **Keterbatasan Navigasi & Fitur Pendukung Perekrut**
   - Belum tersedia tautan langsung untuk mengunduh berkas **CV (PDF)**.
   - Status modal proyek dan filter belum tersinkronisasi dengan parameter URL (*query string*), sehingga halaman tidak bisa dibagikan dalam kondisi membuka studi kasus tertentu secara langsung.
   - Belum ada tombol beralih tema (*Dark / Light Mode*) dan *focus trap* keyboard penuh di dalam modal.

---

## Rencana Pengembangan (Roadmap Improvement)

- [ ] **Finalisasi Konten & Tautan**: Mengganti seluruh URL kontak di `src/data/profile.ts`, menambahkan tautan repository/demo di `src/data/project.ts`, dan memfinalisasi data studi kasus Riset Operasi.
- [ ] **Penambahan Galeri Visual Studi Kasus**: Menambahkan properti `screenshots?: string[]` pada `ProjectItem` dan menyimpannya di `public/images/` untuk ditampilkan di `ProjectDetailModal`.
- [ ] **Ekspansi Diagram Arsitektur ProposalArena**: Menambahkan objek alur kedua pada `src/data/architecture.ts` untuk memvisualisasikan pemrosesan PDF lokal dan sesi tanya jawab suara.
- [ ] **Fitur Unduh CV & Kontak Cepat**: Menambahkan tombol unduh CV PDF di bagian Hero/Footer serta fitur *copy email to clipboard*.
- [ ] **Optimasi SEO & Deployment**: Melengkapi meta tag Open Graph di `index.html` dan men-deploy aplikasi ke **Vercel** atau **Netlify**.