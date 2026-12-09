import { useMemo, useState } from 'react';
import { studentProfile } from './data/profile';
import { projectsData } from './data/project';
import { architectureFlowsData } from './data/architecture';
import { campusExperiencesData } from './data/experience';
import type {
  ProjectItem,
  ProjectRoleFilter,
  SystemExecutionMode,
} from './types/portofolio';
import { filterProjects, getProjectRoleCounts } from './utils/filterProject';
import { ArchitectureSwitcher } from './components/interactive/ArchitectureSwitcher';
import { ProjectDetailModal } from './components/interactive/ProjectDetailModal';
import { ProjectFilterBar } from './components/interactive/ProjectFilterBar';

export function App() {
  const profile = studentProfile;
  const projects = projectsData;
  const architectureFlows = architectureFlowsData;
  const experiences = campusExperiencesData;

  // State Filter & Pencarian Studi Kasus
  const [selectedRole, setSelectedRole] = useState<ProjectRoleFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [includeDrafts, setIncludeDrafts] = useState(true);

  // State Modal Detail Proyek
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  // State Simulator Arsitektur Interaktif
  const [selectedFlowId, setSelectedFlowId] = useState<string>(
    architectureFlows[0]?.id ?? ''
  );
  const [architectureMode, setArchitectureMode] =
    useState<SystemExecutionMode>('normal');

  const filteredProjects = useMemo(
    () =>
      filterProjects(projects, {
        role: selectedRole,
        includeDrafts,
        searchQuery,
      }),
    [projects, selectedRole, includeDrafts, searchQuery]
  );

  const roleCounts = useMemo(
    () => getProjectRoleCounts(projects, includeDrafts),
    [projects, includeDrafts]
  );

  const handleJumpToArchitecture = (flowId: string) => {
    setSelectedFlowId(flowId);
    const section = document.getElementById('architecture-section');
    section?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/15 font-mono text-sm font-bold text-emerald-400">
              BN
            </span>
            <div>
              <span className="font-bold tracking-tight text-white">
                {profile.fullName}
              </span>
              <span className="ml-2 hidden text-xs text-slate-400 lg:inline">
                • {profile.program} ({profile.university})
              </span>
            </div>
          </a>

          <nav
            aria-label="Navigasi utama"
            className="flex items-center gap-4 text-xs font-medium text-slate-300 sm:gap-6 sm:text-sm"
          >
            <a href="#projects-section" className="transition hover:text-emerald-400">
              Proyek
            </a>
            <a href="#architecture-section" className="transition hover:text-emerald-400">
              Arsitektur
            </a>
            <a href="#skills-section" className="transition hover:text-emerald-400">
              Keahlian
            </a>
            <a href="#experience-section" className="transition hover:text-emerald-400">
              Pengalaman
            </a>
            <a
              href="#contact-section"
              className="hidden rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20 sm:inline-block"
            >
              Kontak
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-20 px-4 py-10 sm:px-6 sm:py-14">
        {/* Hero & Ketersediaan Magang */}
        <section className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-6 sm:p-10">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              {profile.internship.isAvailable && (
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Tersedia Magang: {profile.internship.period}
                </span>
              )}
              <span className="rounded-full border border-slate-700/80 bg-slate-800/70 px-3 py-1 text-xs text-slate-300">
                {profile.internship.workMode.join(' • ')} ({profile.internship.location})
              </span>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                {profile.faculty} — Semester {profile.semester}
              </p>
              <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl lg:leading-tight">
                {profile.headline}
              </h1>
              <p className="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {profile.summary}
              </p>
            </div>

            {/* Target Peran Magang */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-400">Target Peran:</span>
              {profile.internship.preferredRoles.map((role) => (
                <span
                  key={role}
                  className="rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-1 text-xs font-medium text-slate-200"
                >
                  {role}
                </span>
              ))}
            </div>

            {/* Tautan Profil & CTA */}
            <div className="flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
              <a
                href="#projects-section"
                className="rounded-xl bg-emerald-500 px-5 py-2.5 text-xs font-semibold text-slate-950 shadow-sm shadow-emerald-500/20 transition hover:bg-emerald-400 sm:text-sm"
              >
                Eksplorasi Studi Kasus ↓
              </a>
              {profile.socials.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target={social.platform === 'Email' ? undefined : '_blank'}
                  rel={social.platform === 'Email' ? undefined : 'noreferrer'}
                  className="rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800 sm:text-sm"
                >
                  {social.platform} ↗
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Section 1: Studi Kasus & Filter Interaktif */}
        <section id="projects-section" className="space-y-6 scroll-mt-20">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-xl font-bold text-white sm:text-2xl">
                Studi Kasus & Proyek Terpilih
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Saring berdasarkan kategori peran teknis atau buka kartu untuk melihat metrik dan arsitektur detail.
              </p>
            </div>
          </div>

          <ProjectFilterBar
            selectedRole={selectedRole}
            onSelectRole={setSelectedRole}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            includeDrafts={includeDrafts}
            onToggleDrafts={setIncludeDrafts}
            roleCounts={roleCounts}
            totalFiltered={filteredProjects.length}
          />

          {filteredProjects.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 p-10 text-center">
              <p className="text-sm font-medium text-slate-300">
                Tidak ada proyek yang sesuai dengan kombinasi filter saat ini.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedRole('All');
                  setSearchQuery('');
                  setIncludeDrafts(true);
                }}
                className="mt-3 rounded-lg bg-slate-800 px-4 py-2 text-xs font-semibold text-emerald-400 hover:bg-slate-700"
              >
                Tampilkan Semua Proyek
              </button>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-5 transition hover:border-slate-700 hover:bg-slate-900"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {project.roles.map((role) => (
                          <span
                            key={role}
                            className="rounded-md bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-emerald-300"
                          >
                            {role}
                          </span>
                        ))}
                      </div>
                      {project.status === 'draft' && (
                        <span className="shrink-0 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                          Draft
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3.5 text-lg font-bold leading-snug text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-400">
                      {project.subtitle}
                    </p>

                    {/* Highlight Metrik Utama */}
                    {project.metrics[0] && (
                      <div className="mt-4 rounded-xl border border-slate-800/90 bg-slate-950/70 px-3 py-2.5">
                        <span className="text-[11px] text-slate-400">
                          {project.metrics[0].label}:{' '}
                        </span>
                        <span className="text-xs font-bold text-emerald-400">
                          {project.metrics[0].value}
                        </span>
                      </div>
                    )}

                    {/* Tech Stack */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-slate-800 bg-slate-950 px-2 py-0.5 text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 4 && (
                        <span className="rounded bg-slate-950 px-2 py-0.5 text-[11px] text-slate-500">
                          +{project.techStack.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-slate-800/80 pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="flex-1 rounded-lg bg-slate-800 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-700"
                    >
                      Detail Studi Kasus
                    </button>
                    {project.architectureFlowId && (
                      <button
                        type="button"
                        onClick={() =>
                          handleJumpToArchitecture(project.architectureFlowId!)
                        }
                        title="Simulasikan arsitektur sistem ini"
                        className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
                      >
                        Arsitektur
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Section 2: Diagram Arsitektur Interaktif */}
        <section id="architecture-section" className="space-y-4 scroll-mt-20">
          <div>
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Eksplorasi Arsitektur Sistem Interaktif
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Uji perubahan alur pemrosesan antara mode layanan AI online dan mode offline/fallback lokal.
            </p>
          </div>

          <ArchitectureSwitcher
            flows={architectureFlows}
            selectedFlowId={selectedFlowId}
            onSelectFlow={setSelectedFlowId}
            mode={architectureMode}
            onModeChange={setArchitectureMode}
          />
        </section>

        {/* Section 3: Keahlian Teknis */}
        <section id="skills-section" className="space-y-4 scroll-mt-20">
          <div>
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Keahlian Teknis & Stack Pengembangan
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Teknologi utama yang digunakan dalam pengembangan antarmuka web, backend, serta integrasi AI.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {profile.skills.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5"
              >
                <h3 className="text-sm font-bold text-emerald-400">
                  {group.category}
                </h3>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-700/80 bg-slate-950 px-2.5 py-1 text-xs font-medium text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Pengalaman Akademik & Kampus */}
        <section id="experience-section" className="space-y-4 scroll-mt-20">
          <div>
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Pengalaman Akademik & Kampus
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Kontribusi sebagai asisten dosen dan asisten praktikum di {profile.university}.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {experiences.map((exp) => (
              <article
                key={exp.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-emerald-400">
                      {exp.courseOrUnit}
                    </span>
                    <span className="rounded-md bg-slate-800 px-2 py-0.5 text-slate-300">
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="mt-2 text-base font-bold text-white sm:text-lg">
                    {exp.roleTitle}
                  </h3>

                  {exp.lecturerName && (
                    <p className="mt-1 text-xs text-slate-400">
                      Dosen Pengampu: <span className="text-slate-300">{exp.lecturerName}</span>
                    </p>
                  )}

                  <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {exp.summary}
                  </p>

                  <ul className="mt-3.5 space-y-2 text-xs text-slate-300">
                    {exp.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-0.5 text-emerald-400">▸</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-800/80 pt-3.5">
                  {exp.toolsUsed.map((tool) => (
                    <span
                      key={tool}
                      className="rounded border border-slate-800 bg-slate-950 px-2 py-0.5 text-[11px] text-slate-400"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* Footer & Informasi Kontak Magang */}
      <footer
        id="contact-section"
        className="mt-16 border-t border-slate-800/80 bg-slate-900/40"
      >
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6">
          <div className="space-y-1.5">
            <h2 className="text-base font-bold text-white sm:text-lg">
              Terbuka untuk Peluang Magang ({profile.internship.period})
            </h2>
            <p className="text-xs text-slate-400 sm:text-sm">
              {profile.fullName} — {profile.program}, {profile.university}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {profile.socials.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target={social.platform === 'Email' ? undefined : '_blank'}
                rel={social.platform === 'Email' ? undefined : 'noreferrer'}
                className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-emerald-500/50 hover:text-emerald-300"
              >
                {social.label} ↗
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* Modal Detail Proyek */}
      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onInspectArchitecture={handleJumpToArchitecture}
      />
    </div>
  );
}

export default App;