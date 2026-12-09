import type { InteractiveArchitectureFlow } from '../types/portofolio.ts';

export const architectureFlowsData: InteractiveArchitectureFlow[] = [
  {
    id: 'akal-hybrid-evaluation',
    projectId: 'akal-writing-studio',
    title: 'Arsitektur Evaluasi Hybrid AKAL (Online Proxy vs Local Fallback)',
    description:
      'Simulasi perpindahan jalur pemrosesan teks dan telemetri ketikan ketika layanan LLM eksternal tersedia maupun saat koneksi terputus.',
    fallbackTrigger: 'Koneksi internet terputus, timeout pada proxy gpt-oss-120b, atau rate-limit API tercapai.',
    nodes: [
      {
        id: 'node-editor-ui',
        order: 1,
        label: 'Studio Menulis & Arena Ketik',
        layer: 'client',
        techBadge: 'React + TypeScript',
        normalMode: {
          status: 'active',
          summary: 'Menangkap input teks draf dan event keystroke secara real-time.',
          mechanism: 'Mengirimkan teks untuk analisis EYD V sekaligus menghitung WPM dan akurasi di sisi klien.',
          latencyNote: '< 16ms UI frame response',
          inputOutputNote: 'Input: Keystrokes & Teks → Output: Payload Evaluasi',
        },
        fallbackMode: {
          status: 'active',
          summary: 'Tetap beroperasi penuh tanpa perubahan antarmuka bagi pengguna.',
          mechanism: 'Mendeteksi kegagalan jaringan dan otomatis mengalihkan payload teks ke mesin aturan lokal.',
          latencyNote: '< 16ms UI frame response',
          inputOutputNote: 'Input: Keystrokes & Teks → Output: Payload Lokal',
        },
        nextNodeIds: ['node-telemetry', 'node-llm-proxy', 'node-local-fallback'],
      },
      {
        id: 'node-telemetry',
        order: 2,
        label: 'Mesin Telemetri Ketikan',
        layer: 'processing',
        techBadge: 'Client-Side Algorithm',
        normalMode: {
          status: 'active',
          summary: 'Menghitung Gross WPM, Net WPM, CPM, dan jarak Levenshtein langsung di browser.',
          mechanism: 'Pemrosesan murni berbasis memori klien tanpa ketergantungan server.',
          latencyNote: '0ms network latency',
        },
        fallbackMode: {
          status: 'active',
          summary: 'Berjalan identik dengan mode normal karena tidak membutuhkan koneksi jaringan.',
          mechanism: 'Seluruh kalkulasi ritme dan akurasi ketikan tetap presisi saat offline.',
          latencyNote: '0ms network latency',
        },
        nextNodeIds: ['node-analytics-store'],
      },
      {
        id: 'node-llm-proxy',
        order: 3,
        label: 'Online Rubric Evaluator',
        layer: 'ai-service',
        techBadge: 'gpt-oss-120b Proxy',
        normalMode: {
          status: 'active',
          summary: 'Mengevaluasi koherensi argumen, diksi, dan tata bahasa EYD V secara mendalam.',
          mechanism: 'Menilai rubrik Aksara, Logika, dan Karsa menggunakan struktur prompt terkalibrasi.',
          latencyNote: '± 1.2s – 2.5s API roundtrip',
          inputOutputNote: 'Output: Skor terstruktur + umpan balik kualitatif per paragraf',
        },
        fallbackMode: {
          status: 'bypassed',
          summary: 'Dilewati (bypassed) karena endpoint tidak dapat dijangkau.',
          mechanism: 'Request dibatalkan setelah melewati batas timeout singkat agar aplikasi tidak macet.',
          latencyNote: 'Timeout guard aktif',
        },
        nextNodeIds: ['node-analytics-store'],
      },
      {
        id: 'node-local-fallback',
        order: 4,
        label: 'Offline Heuristic Fallback Engine',
        layer: 'local-engine',
        techBadge: 'TypeScript Rule Engine',
        normalMode: {
          status: 'standby',
          summary: 'Siaga di latar belakang sebagai cadangan otomatis.',
          mechanism: 'Tidak mengeksekusi penilaian berat selama layanan LLM utama merespons normal.',
        },
        fallbackMode: {
          status: 'active',
          summary: 'Mengambil alih penilaian struktur dasar, ejaan umum, dan keterbacaan secara offline.',
          mechanism: 'Menjalankan pengecekan pola EYD V deterministik dan metrik struktur kalimat di browser.',
          latencyNote: '< 50ms local execution',
          inputOutputNote: 'Output: Skor estimasi lokal + indikator mode offline',
        },
        nextNodeIds: ['node-analytics-store'],
      },
      {
        id: 'node-analytics-store',
        order: 5,
        label: 'Dasbor Analitik & Riwayat Sesi',
        layer: 'storage',
        techBadge: 'LocalStorage + Recharts',
        normalMode: {
          status: 'active',
          summary: 'Menyimpan hasil lengkap evaluasi AI dan memvisualisasikan tren peningkatan.',
          mechanism: 'Menandai sesi dengan metadata sumber evaluasi online.',
        },
        fallbackMode: {
          status: 'degraded',
          summary: 'Menyimpan hasil evaluasi lokal dengan penanda sesi offline.',
          mechanism: 'Memastikan progres latihan pengguna tidak hilang meski dikerjakan tanpa internet.',
        },
      },
    ],
  },
];