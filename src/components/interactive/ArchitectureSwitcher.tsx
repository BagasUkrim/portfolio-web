import { useState } from 'react';
import type {
  ArchitectureModeBehavior,
  InteractiveArchitectureFlow,
  SystemExecutionMode,
} from '../../types/portofolio.ts';
import {
  findArchitectureFlow,
  getResolvedArchitectureNodes,
  summarizeArchitectureMode,
} from '../../utils';

export interface ArchitectureSwitcherProps {
  flows: InteractiveArchitectureFlow[];
  selectedFlowId: string;
  onSelectFlow: (flowId: string) => void;
  mode: SystemExecutionMode;
  onModeChange: (mode: SystemExecutionMode) => void;
}

const STATUS_BADGE_STYLES: Record<ArchitectureModeBehavior['status'], string> = {
  active: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300',
  degraded: 'border-amber-500/40 bg-amber-500/15 text-amber-300',
  standby: 'border-sky-500/40 bg-sky-500/15 text-sky-300',
  bypassed: 'border-rose-500/40 bg-rose-500/15 text-rose-300',
};

export function ArchitectureSwitcher({
  flows,
  selectedFlowId,
  onSelectFlow,
  mode,
  onModeChange,
}: ArchitectureSwitcherProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  const activeFlow = findArchitectureFlow(flows, selectedFlowId);
  if (!activeFlow) return null;

  const resolvedNodes = getResolvedArchitectureNodes(activeFlow, mode);
  const summary = summarizeArchitectureMode(activeFlow, mode);

  const inspectedNode =
    resolvedNodes.find((node) => node.id === selectedNodeId) ?? resolvedNodes[0];

  const downstreamLabels = (inspectedNode?.nextNodeIds ?? [])
    .map((targetId) => resolvedNodes.find((n) => n.id === targetId)?.label)
    .filter((label): label is string => Boolean(label));

  return (
    <div className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
      {/* Header & Sakelar Mode */}
      <div className="flex flex-col gap-4 border-b border-slate-800 pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          {flows.length > 1 && (
            <div className="mb-2 flex flex-wrap gap-2">
              {flows.map((flow) => (
                <button
                  key={flow.id}
                  type="button"
                  onClick={() => {
                    onSelectFlow(flow.id);
                    setSelectedNodeId(null);
                  }}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                    flow.id === activeFlow.id
                      ? 'bg-slate-700 text-white'
                      : 'bg-slate-800/60 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {flow.title}
                </button>
              ))}
            </div>
          )}

          <h3 className="text-lg font-bold text-white sm:text-xl">
            {activeFlow.title}
          </h3>
          <p className="text-sm text-slate-400">{activeFlow.description}</p>
        </div>

        <div
          className="inline-flex self-start rounded-xl border border-slate-700 bg-slate-950 p-1"
          role="group"
          aria-label="Pilih mode eksekusi arsitektur"
        >
          <button
            type="button"
            onClick={() => onModeChange('normal')}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition sm:text-sm ${
              mode === 'normal'
                ? 'bg-emerald-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            ● Mode Normal (Online)
          </button>
          <button
            type="button"
            onClick={() => onModeChange('fallback')}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition sm:text-sm ${
              mode === 'fallback'
                ? 'bg-amber-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            ⚡ Mode Offline / Fallback
          </button>
        </div>
      </div>

      {/* Informasi Pemicu & Ringkasan Status */}
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/70 p-4 sm:flex-row sm:items-center">
        <div className="text-xs leading-relaxed text-slate-300">
          <span className="font-semibold text-amber-400">
            Kondisi Pemicu Fallback:{' '}
          </span>
          {activeFlow.fallbackTrigger}
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-medium">
          <span className="rounded-md bg-emerald-500/10 px-2.5 py-1 text-emerald-300">
            Aktif: {summary.activeCount}
          </span>
          {summary.degradedCount > 0 && (
            <span className="rounded-md bg-amber-500/10 px-2.5 py-1 text-amber-300">
              Terbatas: {summary.degradedCount}
            </span>
          )}
          {summary.standbyCount > 0 && (
            <span className="rounded-md bg-sky-500/10 px-2.5 py-1 text-sky-300">
              Siaga: {summary.standbyCount}
            </span>
          )}
          {summary.bypassedCount > 0 && (
            <span className="rounded-md bg-rose-500/10 px-2.5 py-1 text-rose-300">
              Dilewati: {summary.bypassedCount}
            </span>
          )}
        </div>
      </div>

      {/* Daftar Node Arsitektur */}
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {resolvedNodes.map((node) => {
          const isSelected = inspectedNode?.id === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedNodeId(node.id)}
              className={`flex flex-col justify-between rounded-xl border p-4 text-left transition ${
                isSelected
                  ? 'border-emerald-500 bg-slate-800/90 ring-1 ring-emerald-500/40'
                  : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
              } ${!node.isOperational ? 'opacity-75' : ''}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                    {node.order}. {node.layerLabel}
                  </span>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${
                      STATUS_BADGE_STYLES[node.behavior.status]
                    }`}
                  >
                    {node.statusLabel}
                  </span>
                </div>

                <h4 className="mt-2 font-semibold text-white">{node.label}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {node.behavior.summary}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-2.5 text-[11px] text-slate-400">
                <span className="font-mono text-slate-300">{node.techBadge}</span>
                {node.behavior.latencyNote && <span>{node.behavior.latencyNote}</span>}
              </div>
            </button>
          );
        })}
      </div>

      {/* Panel Inspeksi Detail Node */}
      {inspectedNode && (
        <div className="space-y-2.5 rounded-xl border border-slate-700/80 bg-slate-950 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-emerald-400 uppercase">
                Inspeksi Node #{inspectedNode.order}:
              </span>
              <span className="text-sm font-bold text-white">
                {inspectedNode.label}
              </span>
            </div>
            <span className="font-mono text-xs text-slate-400">
              {inspectedNode.techBadge}
            </span>
          </div>

          <p className="text-sm text-slate-300">
            {inspectedNode.behavior.mechanism}
          </p>

          {inspectedNode.behavior.inputOutputNote && (
            <p className="rounded-lg bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-300">
              {inspectedNode.behavior.inputOutputNote}
            </p>
          )}

          {downstreamLabels.length > 0 && (
            <p className="text-xs text-slate-400">
              <span className="font-semibold text-slate-300">Alur Lanjutan: </span>
              {downstreamLabels.join(' • ')}
            </p>
          )}
        </div>
      )}
    </div>
  );
}