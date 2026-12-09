import type {
  ArchitectureLayer,
  ArchitectureModeBehavior,
  ArchitectureNode,
  InteractiveArchitectureFlow,
  SystemExecutionMode,
} from '../types/portofolio.ts';

export interface ResolvedArchitectureNode extends ArchitectureNode {
  activeMode: SystemExecutionMode;
  behavior: ArchitectureModeBehavior;
  isOperational: boolean;
  statusLabel: string;
  layerLabel: string;
}

export interface ArchitectureModeSummary {
  totalNodes: number;
  activeCount: number;
  degradedCount: number;
  standbyCount: number;
  bypassedCount: number;
}

const LAYER_LABELS: Record<ArchitectureLayer, string> = {
  client: 'Antarmuka Klien',
  processing: 'Pemrosesan Lokal',
  'ai-service': 'Layanan AI (Online)',
  'local-engine': 'Mesin Fallback Lokal',
  storage: 'Penyimpanan & Analitik',
};

const STATUS_LABELS: Record<ArchitectureModeBehavior['status'], string> = {
  active: 'Aktif',
  degraded: 'Mode Terbatas',
  standby: 'Siaga',
  bypassed: 'Dilewati (Offline)',
};

/**
 * Mengambil perilaku node sesuai mode sistem yang sedang dipilih ('normal' atau 'fallback').
 */
export function resolveNodeBehavior(
  node: ArchitectureNode,
  mode: SystemExecutionMode
): ArchitectureModeBehavior {
  return mode === 'normal' ? node.normalMode : node.fallbackMode;
}

/**
 * Mengurutkan seluruh node arsitektur dan memperkaya masing-masing node
 * dengan status aktif, label lapisan, dan indikator operasional siap render.
 */
export function getResolvedArchitectureNodes(
  flow: InteractiveArchitectureFlow,
  mode: SystemExecutionMode
): ResolvedArchitectureNode[] {
  return [...flow.nodes]
    .sort((a, b) => a.order - b.order)
    .map((node) => {
      const behavior = resolveNodeBehavior(node, mode);
      const isOperational =
        behavior.status === 'active' || behavior.status === 'degraded';

      return {
        ...node,
        activeMode: mode,
        behavior,
        isOperational,
        statusLabel: STATUS_LABELS[behavior.status],
        layerLabel: LAYER_LABELS[node.layer],
      };
    });
}

/**
 * Menghitung ringkasan jumlah node berdasarkan status eksekusinya pada mode aktif.
 */
export function summarizeArchitectureMode(
  flow: InteractiveArchitectureFlow,
  mode: SystemExecutionMode
): ArchitectureModeSummary {
  const summary: ArchitectureModeSummary = {
    totalNodes: flow.nodes.length,
    activeCount: 0,
    degradedCount: 0,
    standbyCount: 0,
    bypassedCount: 0,
  };

  for (const node of flow.nodes) {
    const { status } = resolveNodeBehavior(node, mode);
    if (status === 'active') summary.activeCount += 1;
    else if (status === 'degraded') summary.degradedCount += 1;
    else if (status === 'standby') summary.standbyCount += 1;
    else if (status === 'bypassed') summary.bypassedCount += 1;
  }

  return summary;
}

/**
 * Mencari definisi alur arsitektur berdasarkan ID alur atau ID proyek terkait.
 */
export function findArchitectureFlow(
  flows: InteractiveArchitectureFlow[],
  flowOrProjectId?: string
): InteractiveArchitectureFlow | undefined {
  if (!flowOrProjectId) return flows[0];

  return flows.find(
    (flow) =>
      flow.id === flowOrProjectId || flow.projectId === flowOrProjectId
  );
}