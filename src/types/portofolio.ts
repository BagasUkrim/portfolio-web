/**
 * Kategori peran utama untuk fitur filter pada daftar proyek/studi kasus.
 */
export type ProjectRole = 'Frontend' | 'AI Integration' | 'Data & Modeling';

/**
 * Opsi filter UI termasuk pilihan untuk menampilkan seluruh kategori.
 */
export type ProjectRoleFilter = 'All' | ProjectRole;

/**
 * Status kesiapan konten proyek agar item yang datanya belum lengkap
 * tetap aman disimpan dan dapat ditandai atau disembunyikan saat build.
 */
export type ProjectStatus = 'draft' | 'final';

/**
 * Mode eksekusi pada diagram arsitektur interaktif.
 */
export type SystemExecutionMode = 'normal' | 'fallback';

/**
 * Lapisan sistem untuk pengelompokan visual node arsitektur.
 */
export type ArchitectureLayer =
  | 'client'
  | 'processing'
  | 'ai-service'
  | 'local-engine'
  | 'storage';

/**
 * Jenis peran akademik di lingkungan kampus.
 */
export type CampusRoleType = 'lecturer-assistant' | 'practicum-assistant';

/**
 * Tautan profil profesional atau kontak.
 */
export interface SocialLink {
  platform: 'GitHub' | 'LinkedIn' | 'Email' | 'Website';
  label: string;
  url: string;
}

/**
 * Informasi ketersediaan dan target periode magang.
 */
export interface InternshipAvailability {
  /** Rentang periode utama, mis. "Januari – Juni 2027" */
  period: string;
  startMonth: string;
  endMonth: string;
  isAvailable: boolean;
  preferredRoles: string[];
  workMode: Array<'Onsite' | 'Hybrid' | 'Remote'>;
  location: string;
}

/**
 * Pengelompokan keahlian teknis berdasarkan kategori.
 */
export interface SkillGroup {
  category: string;
  items: string[];
}

/**
 * Data profil ringkas mahasiswa dan kesiapan magang.
 */
export interface StudentProfile {
  fullName: string;
  nim?: string;
  headline: string;
  university: string;
  faculty: string;
  program: string;
  semester: number;
  summary: string;
  skills: SkillGroup[];
  internship: InternshipAvailability;
  socials: SocialLink[];
}

/**
 * Metrik atau hasil terukur dari sebuah studi kasus proyek.
 */
export interface ProjectMetric {
  label: string;
  value: string;
  context?: string;
}

/**
 * Tautan pendukung proyek (opsional untuk proyek berstatus draft).
 */
export interface ProjectLinks {
  repoUrl?: string;
  liveUrl?: string;
  documentationUrl?: string;
}

/**
 * Representasi satu item proyek atau studi kasus portofolio.
 */
export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  /** Menentukan apakah proyek siap tampil penuh ('final') atau masih disusun ('draft') */
  status: ProjectStatus;
  featured?: boolean;
  period: string;
  /** Mendukung multi-peran agar satu proyek bisa muncul di beberapa filter */
  roles: ProjectRole[];
  problem: string;
  solution: string;
  techStack: string[];
  /** Daftar metrik kuantitatif maupun kualitatif hasil implementasi */
  metrics: ProjectMetric[];
  highlights?: string[];
  links?: ProjectLinks;
  /** Penanda jika proyek terhubung dengan diagram arsitektur interaktif */
  architectureFlowId?: string;
}

/**
 * Perilaku spesifik sebuah node arsitektur pada mode tertentu (normal atau fallback).
 */
export interface ArchitectureModeBehavior {
  status: 'active' | 'bypassed' | 'standby' | 'degraded';
  summary: string;
  mechanism: string;
  latencyNote?: string;
  inputOutputNote?: string;
}

/**
 * Satu node dalam alur arsitektur interaktif yang membandingkan
 * jalur eksekusi normal (online/API) dan jalur offline/fallback.
 */
export interface ArchitectureNode {
  id: string;
  order: number;
  label: string;
  layer: ArchitectureLayer;
  techBadge: string;
  normalMode: ArchitectureModeBehavior;
  fallbackMode: ArchitectureModeBehavior;
  nextNodeIds?: string[];
}

/**
 * Paket alur arsitektur interaktif untuk satu sistem/studi kasus.
 */
export interface InteractiveArchitectureFlow {
  id: string;
  projectId: string;
  title: string;
  description: string;
  /** Kondisi pemicu perpindahan dari mode normal ke fallback */
  fallbackTrigger: string;
  nodes: ArchitectureNode[];
}

/**
 * Pengalaman akademik kampus (asisten dosen maupun asisten praktikum).
 */
export interface CampusExperience {
  id: string;
  roleType: CampusRoleType;
  roleTitle: string;
  courseOrUnit: string;
  institution: string;
  period: string;
  lecturerName?: string;
  summary: string;
  responsibilities: string[];
  toolsUsed: string[];
  deliverables?: string[];
}

/**
 * Kontrak agregat seluruh data portofolio yang dikonsumsi oleh App.tsx.
 */
export interface PortfolioContent {
  profile: StudentProfile;
  projects: ProjectItem[];
  architectureFlows: InteractiveArchitectureFlow[];
  experiences: CampusExperience[];
}