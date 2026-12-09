import type { CampusExperience } from '../types/portofolio.ts';

export const campusExperiencesData: CampusExperience[] = [
  {
    id: 'asisten-dosen-wisudawan-2024',
    roleType: 'lecturer-assistant',
    roleTitle: 'Asisten Dosen — Pengelolaan Data Wisudawan',
    courseOrUnit: 'Program Studi Informatika',
    institution: 'Universitas Kristen Immanuel Yogyakarta',
    period: '2026',
    summary:
      'Bertanggung jawab dalam digitalisasi, verifikasi, dan penginputan arsip data lulusan (wisudawan) tahun 2024 ke dalam sistem basis data program studi.',
    responsibilities: [
      'Melakukan validasi kelengkapan atribut akademik data wisudawan tahun 2024 sebelum proses entri.',
      'Menginput dan menstandarkan format catatan lulusan ke dalam basis data Program Studi Informatika.',
      'Menjaga akurasi dan konsistensi relasi data untuk kebutuhan pelaporan akademik jurusan.',
    ],
    toolsUsed: ['Database Management', 'Data Validation', 'Spreadsheet'],
    deliverables: ['Rekapitulasi terstruktur basis data wisudawan tahun 2024'],
  },
  {
    id: 'asisten-praktikum-pemrograman-web',
    roleType: 'practicum-assistant',
    roleTitle: 'Asisten Praktikum Pemrograman Web',
    courseOrUnit: 'Praktikum Pemrograman Web',
    institution: 'Universitas Kristen Immanuel Yogyakarta',
    period: '2026',
    lecturerName: "Yo'el Pieter Sumihar, S.Kom., M.Cs.",
    summary:
      'Mendampingi mahasiswa dalam sesi praktikum mingguan pengembangan web mulai dari tata letak antarmuka hingga pemrosesan backend PHP dan pembuatan dokumen PDF.',
    responsibilities: [
      'Membimbing implementasi layout responsif menggunakan HTML, CSS Flexbox, dan CSS Grid di Visual Studio Code.',
      'Membantu debugging kode interaktivitas klien menggunakan JavaScript Native dan jQuery.',
      'Mendampingi penyusunan pemrosesan form PHP dasar, halaman publik, manajemen dependensi dengan Composer, serta ekspor dokumen menggunakan DOMPDF.',
    ],
    toolsUsed: ['HTML5', 'CSS (Flexbox & Grid)', 'JavaScript & jQuery', 'PHP', 'Composer', 'DOMPDF', 'VS Code'],
    deliverables: ['Panduan teknis sesi praktikum dan pendampingan pengerjaan modul mahasiswa'],
  },
];