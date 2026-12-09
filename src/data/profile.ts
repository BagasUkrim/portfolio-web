import type { StudentProfile } from '../types/portofolio.ts';

export const studentProfile: StudentProfile = {
  fullName: 'Bagas Nesher Rehuel',
  nim: '2442102116',
  headline: 'Mahasiswa Informatika (Semester 5) — Frontend & AI Application Developer',
  university: 'Universitas Kristen Immanuel Yogyakarta',
  faculty: 'Fakultas Sains dan Komputer',
  program: 'Informatika',
  semester: 5,
  summary:
    'Mahasiswa Informatika dengan fokus pada pengembangan antarmuka web interaktif berbasis React dan TypeScript, integrasi sistem evaluasi berbasis LLM dengan arsitektur hybrid/offline-fallback, serta pemodelan data kuantitatif.',
  skills: [
    {
      category: 'Frontend Development',
      items: ['React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Recharts', 'HTML/CSS Grid & Flexbox'],
    },
    {
      category: 'Backend & Runtime',
      items: ['Bun', 'Vite', 'Node.js', 'PHP', 'Composer', 'DOMPDF'],
    },
    {
      category: 'AI & Data Modeling',
      items: ['Google Gemini API', 'Groq API', 'Prompt & Rubric Engineering', 'Python (Google Colab)', 'Queuing Theory'],
    },
  ],
  internship: {
    period: 'Januari – Juni 2027',
    startMonth: 'Januari 2027',
    endMonth: 'Juni 2027',
    isAvailable: true,
    preferredRoles: ['Frontend Developer', 'Fullstack Web Developer', 'AI Integration Engineer'],
    workMode: ['Onsite', 'Hybrid', 'Remote'],
    location: 'Yogyakarta / Fleksibel',
  },
  socials: [
    {
      platform: 'GitHub',
      label: 'GitHub Profile',
      url: 'https://github.com/username-anda',
    },
    {
      platform: 'LinkedIn',
      label: 'LinkedIn Profile',
      url: 'https://linkedin.com/in/username-anda',
    },
    {
      platform: 'Email',
      label: 'Email Kontak',
      url: 'mailto:email.anda@example.com',
    },
  ],
};