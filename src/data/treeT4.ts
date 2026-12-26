export type Child65Side = 'left' | 'right';
export type TraversalType = 'preorder' | 'inorder' | 'postorder';

export interface TreeNodeData {
  id: number;
  parent: number | null;
  left: number | null;
  right: number | null;
  depth: number;
  heightToLeaf: number;
  degree: number;
  role: 'root' | 'internal' | 'leaf';
  note: string;
}

export interface NodePosition {
  x: number;
  y: number;
}

export interface TraversalStep {
  stepIndex: number;
  type: 'call' | 'visit' | 'return';
  nodeId: number;
  activeLine: number; // 1-indexed line in pseudocode
  message: string;
  stack: number[]; // call stack top is last item
  visitedOrder: number[]; // nodes printed up to & including this step
  activeEdge: { from: number; to: number } | null;
  fromSide?: 'left' | 'right' | 'root';
}

export const GROUND_TRUTH = {
  preorder: [1, 3, 5, 7, 9, 95, 85, 80, 70, 65, 75, 110, 100, 12, 11, 10],
  inorderLeft: [9, 7, 5, 3, 1, 65, 70, 80, 75, 85, 95, 100, 110, 11, 12, 10],
  inorderRight: [9, 7, 5, 3, 1, 70, 65, 80, 75, 85, 95, 100, 110, 11, 12, 10],
  postorder: [9, 7, 5, 3, 65, 70, 75, 80, 85, 100, 11, 10, 12, 110, 95, 1],
} as const;

export const HEIGHT_PATH_NODES = [1, 95, 85, 80, 70, 65];
export const LEAF_NODES = [9, 65, 75, 100, 11, 10];
export const INTERNAL_NODES = [1, 3, 5, 7, 95, 85, 80, 70, 110, 12];
export const DEGREE_1_NODES = [3, 5, 7, 85, 70];
export const DEGREE_2_NODES = [1, 95, 80, 110, 12];

export const SVG_VIEWBOX = { width: 820, height: 472 };

export function getTreeNodes(child65Side: Child65Side): Record<number, TreeNodeData> {
  const isLeft = child65Side === 'left';
  return {
    1: {
      id: 1,
      parent: null,
      left: 3,
      right: 95,
      depth: 0,
      heightToLeaf: 5,
      degree: 2,
      role: 'root',
      note: 'Akar (Root) pohon. Tidak memiliki parent dan membuka 2 cabang utama.',
    },
    3: {
      id: 3,
      parent: 1,
      left: 5,
      right: null,
      depth: 1,
      heightToLeaf: 3,
      degree: 1,
      role: 'internal',
      note: 'Cabang kiri root 1. Memulai rantai miring kiri (3 → 5 → 7 → 9).',
    },
    5: {
      id: 5,
      parent: 3,
      left: 7,
      right: null,
      depth: 2,
      heightToLeaf: 2,
      degree: 1,
      role: 'internal',
      note: 'Simpul dalam berderajat 1 (hanya memiliki anak kiri 7).',
    },
    7: {
      id: 7,
      parent: 5,
      left: 9,
      right: null,
      depth: 3,
      heightToLeaf: 1,
      degree: 1,
      role: 'internal',
      note: 'Simpul dalam berderajat 1, parent dari daun 9.',
    },
    9: {
      id: 9,
      parent: 7,
      left: null,
      right: null,
      depth: 4,
      heightToLeaf: 0,
      degree: 0,
      role: 'leaf',
      note: 'Daun (Leaf) paling kiri. Selalu dicetak pertama pada In-order & Post-order.',
    },
    95: {
      id: 95,
      parent: 1,
      left: 85,
      right: 110,
      depth: 1,
      heightToLeaf: 4,
      degree: 2,
      role: 'internal',
      note: 'Cabang kanan root 1. Subtree ini menampung 11 dari 16 simpul T4.',
    },
    85: {
      id: 85,
      parent: 95,
      left: 80,
      right: null,
      depth: 2,
      heightToLeaf: 3,
      degree: 1,
      role: 'internal',
      note: 'Simpul dalam berderajat 1 dengan anak kiri 80.',
    },
    80: {
      id: 80,
      parent: 85,
      left: 70,
      right: 75,
      depth: 3,
      heightToLeaf: 2,
      degree: 2,
      role: 'internal',
      note: 'Simpul dalam berderajat 2. Cabang kirinya mengarah ke simpul terdalam 65.',
    },
    70: {
      id: 70,
      parent: 80,
      left: isLeft ? 65 : null,
      right: isLeft ? null : 65,
      depth: 4,
      heightToLeaf: 1,
      degree: 1,
      role: 'internal',
      note: isLeft
        ? 'Memiliki anak tunggal 65 di sisi KIRI (default). Pada In-order: 65 lalu 70.'
        : 'Memiliki anak tunggal 65 di sisi KANAN (alternatif). Pada In-order: 70 lalu 65.',
    },
    65: {
      id: 65,
      parent: 70,
      left: null,
      right: null,
      depth: 5,
      heightToLeaf: 0,
      degree: 0,
      role: 'leaf',
      note: 'Daun terdalam (Level/Depth 5). Menentukan tinggi pohon T4 = 5 sisi.',
    },
    75: {
      id: 75,
      parent: 80,
      left: null,
      right: null,
      depth: 4,
      heightToLeaf: 0,
      degree: 0,
      role: 'leaf',
      note: 'Daun anak kanan dari simpul 80.',
    },
    110: {
      id: 110,
      parent: 95,
      left: 100,
      right: 12,
      depth: 2,
      heightToLeaf: 2,
      degree: 2,
      role: 'internal',
      note: 'Simpul dalam berderajat 2. Bukti bukan BST: anak kanan 12 < 110.',
    },
    100: {
      id: 100,
      parent: 110,
      left: null,
      right: null,
      depth: 3,
      heightToLeaf: 0,
      degree: 0,
      role: 'leaf',
      note: 'Daun anak kiri dari simpul 110.',
    },
    12: {
      id: 12,
      parent: 110,
      left: 11,
      right: 10,
      depth: 3,
      heightToLeaf: 1,
      degree: 2,
      role: 'internal',
      note: 'Simpul dalam berderajat 2. Bukti bukan BST: anak kanan 10 < 12.',
    },
    11: {
      id: 11,
      parent: 12,
      left: null,
      right: null,
      depth: 4,
      heightToLeaf: 0,
      degree: 0,
      role: 'leaf',
      note: 'Daun anak kiri dari simpul 12.',
    },
    10: {
      id: 10,
      parent: 12,
      left: null,
      right: null,
      depth: 4,
      heightToLeaf: 0,
      degree: 0,
      role: 'leaf',
      note: 'Daun paling kanan. Selalu dicetak terakhir pada Pre-order & In-order.',
    },
  };
}

export function getNodePositions(child65Side: Child65Side): Record<number, NodePosition> {
  return {
    1: { x: 360, y: 50 },
    3: { x: 195, y: 124 },
    95: { x: 525, y: 124 },
    5: { x: 145, y: 198 },
    85: { x: 425, y: 198 },
    110: { x: 650, y: 198 },
    7: { x: 105, y: 272 },
    80: { x: 365, y: 272 },
    100: { x: 572, y: 272 },
    12: { x: 718, y: 272 },
    9: { x: 66, y: 346 },
    70: { x: 300, y: 346 },
    75: { x: 432, y: 346 },
    11: { x: 672, y: 346 },
    10: { x: 762, y: 346 },
    65: { x: child65Side === 'left' ? 248 : 352, y: 420 },
  };
}

export interface TreeEdge {
  from: number;
  to: number;
  side: 'left' | 'right';
}

export function getTreeEdges(child65Side: Child65Side): TreeEdge[] {
  const nodes = getTreeNodes(child65Side);
  const edges: TreeEdge[] = [];
  for (const key of Object.keys(nodes)) {
    const node = nodes[Number(key)];
    if (node.left !== null) {
      edges.push({ from: node.id, to: node.left, side: 'left' });
    }
    if (node.right !== null) {
      edges.push({ from: node.id, to: node.right, side: 'right' });
    }
  }
  return edges;
}

export const PSEUDOCODE: Record<TraversalType, { fnName: string; rule: string; shortRule: string; lines: string[] }> = {
  preorder: {
    fnName: 'preOrder',
    rule: 'Root → Left → Right',
    shortRule: 'Cetak dulu, baru kiri, lalu kanan',
    lines: [
      'procedure preOrder(node):',
      '  if node == null then return',
      '  cetak(node.nilai)          // Root',
      '  preOrder(node.left)        // Left',
      '  preOrder(node.right)       // Right',
    ],
  },
  inorder: {
    fnName: 'inOrder',
    rule: 'Left → Root → Right',
    shortRule: 'Kiri dulu, lalu cetak, baru kanan',
    lines: [
      'procedure inOrder(node):',
      '  if node == null then return',
      '  inOrder(node.left)         // Left',
      '  cetak(node.nilai)          // Root',
      '  inOrder(node.right)        // Right',
    ],
  },
  postorder: {
    fnName: 'postOrder',
    rule: 'Left → Right → Root',
    shortRule: 'Kiri, kanan, cetak paling akhir',
    lines: [
      'procedure postOrder(node):',
      '  if node == null then return',
      '  postOrder(node.left)       // Left',
      '  postOrder(node.right)      // Right',
      '  cetak(node.nilai)          // Root',
    ],
  },
};

export function runRecursiveTraversal(type: TraversalType, child65Side: Child65Side): number[] {
  const nodes = getTreeNodes(child65Side);
  const result: number[] = [];

  function traverse(id: number | null) {
    if (id === null) return;
    const node = nodes[id];
    if (type === 'preorder') result.push(node.id);
    traverse(node.left);
    if (type === 'inorder') result.push(node.id);
    traverse(node.right);
    if (type === 'postorder') result.push(node.id);
  }

  traverse(1);
  return result;
}

export function generateTraversalSteps(
  type: TraversalType,
  child65Side: Child65Side,
  mode: 'detail' | 'compact' = 'detail'
): TraversalStep[] {
  const nodes = getTreeNodes(child65Side);
  const steps: TraversalStep[] = [];
  const stack: number[] = [];
  const visited: number[] = [];
  const fn = PSEUDOCODE[type].fnName;

  function pushStep(
    stepType: 'call' | 'visit' | 'return',
    nodeId: number,
    activeLine: number,
    message: string,
    activeEdge: { from: number; to: number } | null,
    fromSide?: 'left' | 'right' | 'root'
  ) {
    steps.push({
      stepIndex: steps.length,
      type: stepType,
      nodeId,
      activeLine,
      message,
      stack: [...stack],
      visitedOrder: [...visited],
      activeEdge,
      fromSide,
    });
  }

  function walk(id: number | null, parentId: number | null, side: 'left' | 'right' | 'root') {
    if (id === null) return;
    const node = nodes[id];
    const edge = parentId !== null ? { from: parentId, to: id } : null;
    stack.push(id);

    const sideLabel =
      side === 'root' ? 'akar (root)' : side === 'left' ? `anak kiri dari ${parentId}` : `anak kanan dari ${parentId}`;

    if (mode === 'detail') {
      pushStep('call', id, 1, `Masuk ${fn}(${id}) — ${sideLabel}.`, edge, side);
    }

    if (type === 'preorder') {
      visited.push(id);
      pushStep(
        'visit',
        id,
        3,
        `Cetak ${id} sebagai urutan #${visited.length} (Root sebelum cabang).`,
        edge,
        side
      );
      walk(node.left, id, 'left');
      walk(node.right, id, 'right');
    } else if (type === 'inorder') {
      walk(node.left, id, 'left');
      visited.push(id);
      const childNote =
        id === 70
          ? child65Side === 'left'
            ? ' (setelah anak kiri 65)'
            : ' (sebelum anak kanan 65)'
          : '';
      pushStep(
        'visit',
        id,
        4,
        `Cetak ${id} sebagai urutan #${visited.length}${childNote}.`,
        edge,
        side
      );
      walk(node.right, id, 'right');
    } else {
      walk(node.left, id, 'left');
      walk(node.right, id, 'right');
      visited.push(id);
      const postNote = id === 1 ? ' (Root selalu terakhir!)' : node.role === 'leaf' ? ' (daun tanpa anak)' : ' (kedua cabang selesai)';
      pushStep(
        'visit',
        id,
        5,
        `Cetak ${id} sebagai urutan #${visited.length}${postNote}.`,
        edge,
        side
      );
    }

    if (mode === 'detail') {
      const returnLine = type === 'preorder' ? 5 : type === 'inorder' ? 5 : 5;
      pushStep(
        'return',
        id,
        returnLine,
        parentId !== null ? `Selesai ${fn}(${id}), kembali ke parent ${parentId}.` : `Selesai ${fn}(1) — seluruh 16 simpul telah dikunjungi!`,
        edge,
        side
      );
    }

    stack.pop();
  }

  walk(1, null, 'root');
  return steps;
}
