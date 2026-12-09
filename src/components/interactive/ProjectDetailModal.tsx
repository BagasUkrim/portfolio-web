import { useEffect } from 'react';
import type { ProjectItem } from '../../types/portofolio.ts';

export interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInspectArchitecture?: (flowId: string) => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onInspectArchitecture,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-700 bg-slate-900 p-6 text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Modal */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                  project.status === 'final'
                    ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-400'
                    : 'border-amber-500/30 bg-amber-500/15 text-amber-300'
                }`}
              >
                {project.status === 'final' ? 'Final Case Study' : 'Draft / Dalam Penyusunan'}
              </span>
              <span className="text-xs text-slate-400">{project.period}</span>
              {project.roles.map((role) => (
                <span
                  key={role}
                  className="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-slate-300"
                >
                  {role}
                </span>
              ))}
            </div>

            <h2
              id="project-modal-title"
              className="text-xl font-bold text-white sm:text-2xl"
            >
              {project.title}
            </h2>
            <p className="text-sm text-slate-400">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-sm text-slate-300 hover:bg-slate-700 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* Isi Studi Kasus */}
        <div className="mt-5 space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
              <h3 className="text-xs font-semibold tracking-wider text-rose-400 uppercase">
                Latar Belakang Masalah
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {project.problem}
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
              <h3 className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                Solusi & Pendekatan Teknis
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Metrik & Hasil */}
          <div>
            <h3 className="mb-3 text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Metrik & Hasil Implementasi
            </h3>
            <div className="grid gap-3 sm:grid-cols-3">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-slate-800 bg-slate-800/40 p-3.5"
                >
                  <p className="text-xs text-slate-400">{metric.label}</p>
                  <p className="mt-1 text-lg font-bold text-emerald-400">
                    {metric.value}
                  </p>
                  {metric.context && (
                    <p className="mt-1 text-xs leading-snug text-slate-400">
                      {metric.context}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Sorotan Teknis */}
          {project.highlights && project.highlights.length > 0 && (
            <div>
              <h3 className="mb-2 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Sorotan Arsitektur & Implementasi
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-0.5 text-emerald-400">▸</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack */}
          <div>
            <h3 className="mb-2 text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Teknologi yang Digunakan
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs font-medium text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Aksi */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
          <div className="flex flex-wrap gap-2">
            {project.links?.repoUrl && (
              <a
                href={project.links.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-slate-700"
              >
                Repository ↗
              </a>
            )}
            {project.links?.liveUrl && (
              <a
                href={project.links.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-slate-700"
              >
                Demo Aplikasi ↗
              </a>
            )}
            {project.links?.documentationUrl && (
              <a
                href={project.links.documentationUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-slate-700"
              >
                Dokumentasi ↗
              </a>
            )}
          </div>

          <div className="flex items-center gap-2">
            {project.architectureFlowId && onInspectArchitecture && (
              <button
                type="button"
                onClick={() => {
                  const flowId = project.architectureFlowId!;
                  onClose();
                  onInspectArchitecture(flowId);
                }}
                className="rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
              >
                Simulasikan Arsitektur ↓
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}