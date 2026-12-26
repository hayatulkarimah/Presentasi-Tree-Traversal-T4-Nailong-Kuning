import React, { useState } from 'react';
import { ArrowLeftRight, Info } from 'lucide-react';
import { ConceptHighlight, TreeCanvas } from '../TreeCanvas';
import { Child65Side, getTreeNodes } from '../../data/treeT4';

interface SlideConceptProps {
  child65Side: Child65Side;
  onToggleChild65: () => void;
  isDark: boolean;
}

const HIGHLIGHT_BUTTONS: { id: ConceptHighlight; label: string; count: string }[] = [
  { id: 'none', label: 'Semua', count: '16' },
  { id: 'root', label: 'Root', count: '1' },
  { id: 'leaf', label: 'Daun (Leaf)', count: '6' },
  { id: 'internal', label: 'Internal', count: '10' },
  { id: 'degree1', label: 'Derajat 1', count: '5' },
  { id: 'degree2', label: 'Derajat 2', count: '5' },
  { id: 'height', label: 'Tinggi = 5', count: '6 node' },
  { id: 'bst', label: 'Bukti ≠ BST', count: '3 sisi' },
];

const TREE_TYPES = [
  {
    name: 'Binary Tree Umum',
    isT4: true,
    rule: 'Maksimal 2 anak per simpul tanpa aturan urutan nilai.',
  },
  {
    name: 'Binary Search Tree (BST)',
    isT4: false,
    rule: 'Wajib kiri < parent < kanan (T4 melanggar: 3 > 1, 10 < 12).',
  },
  {
    name: 'Full Binary Tree',
    isT4: false,
    rule: 'Setiap simpul punya 0 atau 2 anak (T4 punya simpul berderajat 1).',
  },
  {
    name: 'Complete / Perfect',
    isT4: false,
    rule: 'Semua level penuh rata kiri (T4 miring di cabang kiri 1→3→5→7→9).',
  },
];

export const SlideConcept: React.FC<SlideConceptProps> = ({
  child65Side,
  onToggleChild65,
  isDark,
}) => {
  const [highlight, setHighlight] = useState<ConceptHighlight>('none');
  const [selectedNodeId, setSelectedNodeId] = useState<number>(1);
  const nodes = getTreeNodes(child65Side);
  const activeNode = nodes[selectedNodeId] ?? nodes[1];

  return (
    <div className="w-full h-full flex flex-col gap-3 animate-slide-in min-h-0">
      {/* Bar Judul Ringkas */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#B45309] dark:text-[#FACC15]">
            Konsep Dasar · Presenter 1: Aah Hayatul Karimah
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#3F2A14] dark:text-[#FEF7DC] leading-tight">
            Struktur &amp; Terminologi Pohon T4
          </h2>
        </div>

        <button
          type="button"
          onClick={onToggleChild65}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] hover:bg-[#FFF7D6] dark:hover:bg-[#3A2C1D] text-xs font-semibold text-[#3F2A14] dark:text-[#FEF7DC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeftRight className="w-3.5 h-3.5 text-[#D97706] dark:text-[#FACC15]" />
          <span>Anak 65 dari 70: {child65Side === 'left' ? 'Kiri' : 'Kanan'}</span>
        </button>
      </div>

      {/* Dua Zona: Kiri Diagram (62%) · Kanan Terminologi (38%) */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Kiri: Panggung Diagram Interaktif */}
        <div className="lg:col-span-7 xl:col-span-8 bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] rounded-3xl p-4 shadow-warm flex flex-col min-h-[340px]">
          {/* Tombol Sorot Terminologi */}
          <div className="flex flex-wrap items-center gap-1.5 pb-2 border-b border-[#FEF3C7] dark:border-[#4D3A26]">
            {HIGHLIGHT_BUTTONS.map((btn) => {
              const active = highlight === btn.id;
              const isBst = btn.id === 'bst';
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setHighlight(btn.id)}
                  className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? isBst
                        ? 'bg-[#DC2626] text-white'
                        : 'bg-[#FFD43B] text-[#3F2A14]'
                      : 'bg-[#FFFDF2] dark:bg-[#241B12] text-[#6B4F2B] dark:text-[#E5D3B3] hover:bg-[#FFF7D6] dark:hover:bg-[#3A2C1D]'
                  }`}
                >
                  {btn.label} <span className="font-mono opacity-75">({btn.count})</span>
                </button>
              );
            })}
          </div>

          <div className="flex-1 min-h-0 pt-1">
            <TreeCanvas
              child65Side={child65Side}
              selectedNodeId={selectedNodeId}
              onSelectNode={(id) => setSelectedNodeId(id)}
              conceptHighlight={highlight}
              isDark={isDark}
            />
          </div>

          <div className="flex items-center justify-between gap-2 pt-1 text-xs text-[#6B4F2B] dark:text-[#C9B28B]">
            <span className="inline-flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 shrink-0" />
              Klik simpul mana saja untuk melihat detail propertinya.
            </span>
            <span className="font-mono tabular-nums whitespace-nowrap shrink-0">
              16 Node · 15 Sisi · Tinggi = 5
            </span>
          </div>
        </div>

        {/* Kanan: Inspektor Node + Jenis Tree */}
        <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-3 min-h-0 overflow-y-auto pr-0.5">
          {/* Metrik Ringkas */}
          <div className="bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] rounded-3xl p-4 shadow-warm grid grid-cols-2 gap-3">
            <div>
              <div className="text-xs text-[#6B4F2B] dark:text-[#C9B28B]">Total Simpul / Sisi</div>
              <div className="font-mono text-xl font-bold text-[#3F2A14] dark:text-[#FEF7DC] tabular-nums">
                16 / 15
              </div>
            </div>
            <div>
              <div className="text-xs text-[#6B4F2B] dark:text-[#C9B28B]">Tinggi / Level</div>
              <div className="font-mono text-xl font-bold text-[#3F2A14] dark:text-[#FEF7DC] tabular-nums">
                5 / 6
              </div>
            </div>
            <div>
              <div className="text-xs text-[#6B4F2B] dark:text-[#C9B28B]">Akar / Daun</div>
              <div className="font-mono text-xl font-bold text-[#3F2A14] dark:text-[#FEF7DC] tabular-nums">
                1 / 6
              </div>
            </div>
            <div>
              <div className="text-xs text-[#6B4F2B] dark:text-[#C9B28B]">Derajat Maks</div>
              <div className="font-mono text-xl font-bold text-[#3F2A14] dark:text-[#FEF7DC] tabular-nums">
                2 anak
              </div>
            </div>
          </div>

          {/* Inspektor Simpul Terpilih */}
          <div className="bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] rounded-3xl p-4 shadow-warm">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#FEF3C7] dark:border-[#4D3A26]">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-[#FFD43B] border-2 border-[#B45309] flex items-center justify-center font-mono font-bold text-[#3F2A14]">
                  {activeNode.id}
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#B45309] dark:text-[#FACC15]">
                    Simpul Terpilih
                  </div>
                  <div className="font-display font-bold text-base text-[#3F2A14] dark:text-[#FEF7DC]">
                    {activeNode.role === 'root'
                      ? 'Root (Akar)'
                      : activeNode.role === 'leaf'
                        ? 'Leaf (Daun)'
                        : 'Internal Node'}
                  </div>
                </div>
              </div>
              <span className="font-mono text-xs text-[#6B4F2B] dark:text-[#FDE68A] tabular-nums">
                Depth {activeNode.depth}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 py-2.5 text-center font-mono text-xs tabular-nums">
              <div className="rounded-xl bg-[#FFFDF2] dark:bg-[#241B12] py-1.5">
                <div className="text-[11px] font-sans text-[#6B4F2B] dark:text-[#C9B28B]">Parent</div>
                <div className="font-bold text-[#3F2A14] dark:text-[#FEF7DC]">
                  {activeNode.parent ?? '—'}
                </div>
              </div>
              <div className="rounded-xl bg-[#FFFDF2] dark:bg-[#241B12] py-1.5">
                <div className="text-[11px] font-sans text-[#6B4F2B] dark:text-[#C9B28B]">Kiri / Kanan</div>
                <div className="font-bold text-[#3F2A14] dark:text-[#FEF7DC]">
                  {activeNode.left ?? '∅'} / {activeNode.right ?? '∅'}
                </div>
              </div>
              <div className="rounded-xl bg-[#FFFDF2] dark:bg-[#241B12] py-1.5">
                <div className="text-[11px] font-sans text-[#6B4F2B] dark:text-[#C9B28B]">Derajat</div>
                <div className="font-bold text-[#3F2A14] dark:text-[#FEF7DC]">{activeNode.degree}</div>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#6B4F2B] dark:text-[#E5D3B3]">
              {activeNode.note}
            </p>
          </div>

          {/* Klasifikasi Jenis Tree */}
          <div className="bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] rounded-3xl p-4 shadow-warm flex-1">
            <h3 className="font-display text-sm font-bold text-[#3F2A14] dark:text-[#FEF7DC] mb-2">
              Klasifikasi Jenis Pohon T4
            </h3>
            <div className="divide-y divide-[#FEF3C7] dark:divide-[#4D3A26]">
              {TREE_TYPES.map((item) => (
                <div
                  key={item.name}
                  className="py-1.5 flex items-start justify-between gap-2 text-xs"
                >
                  <div>
                    <div className="font-semibold text-[#3F2A14] dark:text-[#FEF7DC]">
                      {item.name}
                    </div>
                    <div className="text-[#6B4F2B] dark:text-[#C9B28B] leading-snug">
                      {item.rule}
                    </div>
                  </div>
                  <span
                    className={`font-semibold whitespace-nowrap shrink-0 ${
                      item.isT4
                        ? 'text-[#92400E] dark:text-[#FACC15]'
                        : 'text-[#6B4F2B]/70 dark:text-[#C9B28B]/70'
                    }`}
                  >
                    {item.isT4 ? 'Ya ✓' : 'Bukan ✕'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
