import type { ProjectItem } from '../types/portofolio.ts';

export const projectsData: ProjectItem[] = [
  {
    id: 'akal-writing-studio',
    slug: 'akal-evaluasi-menulis-mengetik',
    title: 'AKAL — Aplikasi Evaluasi Menulis & Mengetik',
    subtitle: 'Platform web evaluasi tulisan bahasa Indonesia berbasis rubrik EYD V dan telemetri ketikan real-time',
    status: 'final',
    featured: true,
    period: '2026',
    roles: ['Frontend', 'AI Integration'],
    problem:
      'Evaluasi kualitas tulisan berbahasa Indonesia dan kecepatan mengetik umumnya berjalan terpisah serta bergantung penuh pada koneksi internet untuk pemrosesan AI.',
    solution:
      'Membangun aplikasi web terpadu dengan tiga ruang kerja utama (Studio Menulis AI, Arena Tes Mengetik, dan Dasbor Analitik) yang menggabungkan penilaian rubrik EYD V melalui proxy LLM online serta mesin fallback lokal saat offline.',
    techStack: ['React', 'TypeScript', 'React Router DOM', 'Tailwind CSS', 'shadcn/ui', 'Recharts', 'Bun'],
    metrics: [
      {
        label: 'Modul Terintegrasi',
        value: '3 Workspace',
        context: 'Studio Menulis AI, Arena Tes Mengetik, Dasbor Analitik',
      },
      {
        label: 'Dimensi Rubrik EYD V',
        value: '3 Aspek',
        context: 'Penilaian terstruktur pada dimensi Aksara, Logika, dan Karsa',
      },
      {
        label: 'Telemetri Mengetik',
        value: '5 Metrik Live',
        context: 'Gross WPM, Net WPM, CPM, akurasi Levenshtein distance, dan konsistensi ritme',
      },
    ],
    highlights: [
      'Arsitektur hybrid yang tetap mampu menjalankan evaluasi dasar secara lokal saat layanan proxy gpt-oss-120b tidak terjangkau.',
      'Visualisasi progres kecepatan mengetik dan skor penulisan secara interaktif menggunakan Recharts.',
    ],
    architectureFlowId: 'akal-hybrid-evaluation',
  },
  {
    id: 'proposal-arena',
    slug: 'proposal-arena-simulator-sidang',
    title: 'ProposalArena — Simulator Sidang Proposal Skripsi',
    subtitle: 'Simulator latihan sidang interaktif local-first berbasis analisis dokumen PDF dan sesi tanya jawab berwaktu',
    status: 'final',
    featured: true,
    period: '2026',
    roles: ['AI Integration', 'Frontend'],
    problem:
      'Mahasiswa sering kesulitan mensimulasikan tekanan tanya jawab sidang proposal secara mandiri berdasarkan isi spesifik dokumen draf mereka sendiri.',
    solution:
      'Mengembangkan simulator berbasis Node.js dengan integrasi Google Gemini API dan Groq API untuk mengekstrak konteks PDF proposal, menjalankan sesi Q&A berwaktu dengan dukungan interaksi suara, serta menghasilkan laporan evaluasi berbasis rubrik.',
    techStack: ['Node.js', 'Google Gemini API', 'Groq API', 'JavaScript', 'PDF Parsing', 'Web Speech API'],
    metrics: [
      {
        label: 'Arsitektur Data',
        value: 'Local-First',
        context: 'Pemrosesan dokumen dan riwayat sesi berjalan langsung di lingkungan lokal pengguna',
      },
      {
        label: 'Engine AI',
        value: 'Dual-Provider',
        context: 'Kombinasi Google Gemini API dan Groq API untuk pemrosesan konteks dan latensi rendah',
      },
      {
        label: 'Mode Simulasi',
        value: 'Voice & Timed Q&A',
        context: 'Mendukung interaksi hands-free dan evaluasi rubrik terstruktur',
      },
    ],
    highlights: [
      'Pemisahan konteks dokumen proposal untuk menjaga relevansi pertanyaan penguji AI.',
      'Laporan akhir otomatis yang memetakan kelemahan argumen dan saran perbaikan.',
    ],
  },
  {
    id: 'mie-gacoan-queue-modeling',
    slug: 'pemodelan-antrian-fulfilment-restoran',
    title: 'Pemodelan Sistem Antrian & Fulfilment Dapur',
    subtitle: 'Studi kuantitatif laju kedatangan, interval penyajian, dan post-service blocking pada alur self-service',
    status: 'draft',
    featured: false,
    period: '2026',
    roles: ['Data & Modeling'],
    problem:
      'Penumpukan pesanan pada jam sibuk tidak hanya dipengaruhi kecepatan masak dapur, tetapi juga hambatan pengambilan pesanan di area self-service.',
    solution:
      'Melakukan observasi lapangan kuantitatif selama satu jam penuh pada jam sibuk untuk memodelkan laju kedatangan pesanan, kapasitas layanan juru masak, dan fenomena post-service blocking serta mengevaluasi opsi sistem pelacakan pesanan.',
    techStack: ['Operations Research', 'Queuing Theory', 'Statistical Modeling', 'Spreadsheet Analysis'],
    metrics: [
      {
        label: 'Sampel Observasi',
        value: '60 Pesanan',
        context: 'Pencatatan interval waktu riil selama 1 jam operasional sibuk (16:59 – 17:58)',
      },
      {
        label: 'Kapasitas Layanan',
        value: '6 Server',
        context: 'Pemodelan paralel distribusi beban kerja juru masak dapur',
      },
      {
        label: 'Temuan Utama',
        value: 'Post-Service Blocking',
        context: 'Identifikasi hambatan pada titik serah terima self-service setelah makanan selesai dimasak',
      },
    ],
    highlights: [
      'Analisis komparatif antara pelacak status berbasis web-app QR dan perangkat buzzer IoT.',
    ],
  },
];