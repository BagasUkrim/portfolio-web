import type { ProjectRoleFilter } from '../../types/portofolio.ts';

export interface ProjectFilterBarProps {
  selectedRole: ProjectRoleFilter;
  onSelectRole: (role: ProjectRoleFilter) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  includeDrafts: boolean;
  onToggleDrafts: (include: boolean) => void;
  roleCounts: Record<ProjectRoleFilter, number>;
  totalFiltered: number;
}

const ROLE_OPTIONS: ProjectRoleFilter[] = [
  'All',
  'Frontend',
  'AI Integration',
  'Data & Modeling',
];

export function ProjectFilterBar({
  selectedRole,
  onSelectRole,
  searchQuery,
  onSearchChange,
  includeDrafts,
  onToggleDrafts,
  roleCounts,
  totalFiltered,
}: ProjectFilterBarProps) {
  const hasActiveFilter = selectedRole !== 'All' || searchQuery.trim() !== '';

  return (
    <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Tab Kategori Peran */}
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter kategori proyek"
        >
          {ROLE_OPTIONS.map((role) => {
            const isActive = selectedRole === role;
            return (
              <button
                key={role}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectRole(role)}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-emerald-500 text-slate-950 shadow-sm shadow-emerald-500/20'
                    : 'border border-slate-700/80 bg-slate-800/80 text-slate-300 hover:border-slate-600 hover:text-white'
                }`}
              >
                <span>{role === 'All' ? 'Semua Proyek' : role}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                    isActive
                      ? 'bg-slate-950/20 text-slate-950'
                      : 'bg-slate-700 text-slate-300'
                  }`}
                >
                  {roleCounts[role]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Kolom Pencarian & Visibilitas Draft */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari proyek atau tech stack..."
              aria-label="Cari proyek atau tech stack"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 pr-8 text-sm text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:outline-none sm:w-64"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Hapus kata kunci"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-300 select-none">
            <input
              type="checkbox"
              checked={includeDrafts}
              onChange={(e) => onToggleDrafts(e.target.checked)}
              className="h-4 w-4 rounded border-slate-600 bg-slate-950 text-emerald-500 focus:ring-emerald-500"
            />
            <span>Sertakan proyek draft</span>
          </label>
        </div>
      </div>

      {/* Ringkasan Status Filter */}
      <div className="flex items-center justify-between border-t border-slate-800/80 pt-3 text-xs text-slate-400">
        <span>
          Menampilkan <strong className="text-slate-200">{totalFiltered}</strong> studi kasus
          {selectedRole !== 'All' && (
            <>
              {' '}
              pada kategori <strong className="text-emerald-400">{selectedRole}</strong>
            </>
          )}
        </span>

        {hasActiveFilter && (
          <button
            type="button"
            onClick={() => {
              onSelectRole('All');
              onSearchChange('');
            }}
            className="font-medium text-emerald-400 hover:text-emerald-300"
          >
            Reset filter
          </button>
        )}
      </div>
    </div>
  );
}