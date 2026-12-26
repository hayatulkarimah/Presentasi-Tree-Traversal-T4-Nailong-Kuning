import React, { useMemo, useState } from 'react';
import { ArrowLeftRight, Check, Copy } from 'lucide-react';
import { Child65Side, TraversalType, runRecursiveTraversal } from '../../data/treeT4';
import { TRAVERSAL_META } from '../../data/presentationContent';

interface SlideSummaryProps {
  child65Side: Child65Side;
  onToggleChild65: () => void;
  onJumpToSlide: (slideIndex: number) => void;
}

export const SlideSummary: React.FC<SlideSummaryProps> = ({
  child65Side,
  onToggleChild65,
  onJumpToSlide,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const outputs = useMemo(
    () => ({
      preorder: runRecursiveTraversal('preorder', child65Side),
      inorder: runRecursiveTraversal('inorder', child65Side),
      postorder: runRecursiveTraversal('postorder', child65Side),
    }),
    [child65Side]
  );

  const handleCopy = async (key: string, values: number[]) => {
    try {
      await navigator.clipboard.writeText(values.join(', '));
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // Clipboard fallback ignored quietly
    }
  };

  const rows: { key: TraversalType; slideIdx: number; highlightPair: boolean }[] = [
    { key: 'preorder', slideIdx: 2, highlightPair: false },
    { key: 'inorder', slideIdx: 3, highlightPair: true },
    { key: 'postorder', slideIdx: 4, highlightPair: false },
  ];

  return (
    <div className="w-full h-full flex flex-col gap-4 animate-slide-in min-h-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#B45309] dark:text-[#FACC15]">
            Ringkasan Hasil · Kolaborasi Aya &amp; Syifa
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#3F2A14] dark:text-[#FEF7DC]">
            Perbandingan Ketiga Traversal T4
          </h2>
        </div>

        <button
          type="button"
          onClick={onToggleChild65}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FFD43B] hover:bg-[#FACC15] text-[#3F2A14] font-semibold text-xs shadow-nailong transition-transform whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeftRight className="w-3.5 h-3.5" />
          <span>Anak 65: {child65Side === 'left' ? 'Kiri (Default)' : 'Kanan (Alternatif)'}</span>
        </button>
      </div>

      {/* Tabel Hasil Utama */}
      <div className="bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] rounded-3xl shadow-warm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#FDE68A] dark:border-[#4D3A26] bg-[#FFF7D6]/70 dark:bg-[#241B12]/70 text-xs font-semibold text-[#6B4F2B] dark:text-[#FDE68A]">
                <th className="py-3 px-4 whitespace-nowrap">Traversal</th>
                <th className="py-3 px-4 whitespace-nowrap">Aturan</th>
                <th className="py-3 px-4 whitespace-nowrap">Posisi Root (1)</th>
                <th className="py-3 px-4 whitespace-nowrap">Dampak Toggle 65</th>
                <th className="py-3 px-4 text-right whitespace-nowrap">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#FEF3C7] dark:divide-[#4D3A26] text-sm">
              {rows.map(({ key, slideIdx, highlightPair }) => {
                const meta = TRAVERSAL_META[key];
                return (
                  <tr key={key} className="hover:bg-[#FFFDF2] dark:hover:bg-[#241B12]/50 transition-colors">
                    <td className="py-3 px-4 font-display font-bold text-[#3F2A14] dark:text-[#FEF7DC] whitespace-nowrap">
                      {meta.name}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-[#6B4F2B] dark:text-[#E5D3B3] whitespace-nowrap">
                      {meta.orderLabel}
                    </td>
                    <td className="py-3 px-4 text-xs font-semibold text-[#3F2A14] dark:text-[#FEF7DC] whitespace-nowrap">
                      {meta.rootPosition}
                    </td>
                    <td className="py-3 px-4 text-xs whitespace-nowrap">
                      <span
                        className={
                          highlightPair
                            ? 'font-semibold text-[#B45309] dark:text-[#FACC15]'
                            : 'text-[#6B4F2B] dark:text-[#C9B28B]'
                        }
                      >
                        {meta.child65Effect}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onJumpToSlide(slideIdx)}
                        className="text-xs font-semibold text-[#92400E] dark:text-[#FACC15] hover:underline cursor-pointer"
                      >
                        Buka simulasi →
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Output Lengkap Ground-Truth */}
      <div className="grid grid-cols-1 gap-3 flex-1 min-h-0 overflow-y-auto pr-0.5">
        {rows.map(({ key, highlightPair }) => {
          const seq = outputs[key];
          const isCopied = copiedKey === key;
          return (
            <div
              key={key}
              className="bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] rounded-3xl px-5 py-4 shadow-warm flex flex-col gap-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display text-base font-bold text-[#3F2A14] dark:text-[#FEF7DC]">
                    {TRAVERSAL_META[key].name}
                  </span>
                  <span className="text-xs text-[#6B4F2B] dark:text-[#C9B28B] font-mono tabular-nums">
                    16 angka
                  </span>
                  {highlightPair && (
                    <span className="text-xs font-semibold text-[#B45309] dark:text-[#FACC15]">
                      {child65Side === 'left'
                        ? 'Pasangan aktif: 65, 70'
                        : 'Pasangan aktif: 70, 65'}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(key, seq)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFFDF2] dark:bg-[#241B12] border border-[#FDE68A] dark:border-[#4D3A26] hover:bg-[#FFF7D6] dark:hover:bg-[#3A2C1D] text-xs font-semibold text-[#3F2A14] dark:text-[#FEF7DC] cursor-pointer whitespace-nowrap shrink-0"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#15803D] dark:text-[#86EFAC]" />
                      <span>Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#D97706] dark:text-[#FACC15]" />
                      <span>Salin Urutan</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {seq.map((num, idx) => {
                  const isSwapped = highlightPair && (num === 65 || num === 70);
                  const isRoot = num === 1;
                  return (
                    <span
                      key={`${key}-${num}-${idx}`}
                      className={`font-mono text-sm font-bold px-2.5 py-1 rounded-xl border tabular-nums transition-colors ${
                        isSwapped
                          ? 'bg-[#FFD43B] text-[#3F2A14] border-[#B45309]'
                          : isRoot
                            ? 'bg-[#3F2A14] text-[#FFD43B] dark:bg-[#FACC15] dark:text-[#3F2A14] border-[#3F2A14]'
                            : 'bg-[#FFFDF2] dark:bg-[#241B12] text-[#3F2A14] dark:text-[#FEF7DC] border-[#FDE68A] dark:border-[#4D3A26]'
                      }`}
                    >
                      {num}
                    </span>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Kompleksitas Waktu & Ruang */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] rounded-2xl px-5 py-3.5 shadow-warm">
            <div className="text-xs text-[#6B4F2B] dark:text-[#C9B28B]">Kompleksitas Waktu</div>
            <div className="flex items-baseline gap-2.5 mt-0.5">
              <span className="font-mono text-xl font-bold text-[#3F2A14] dark:text-[#FEF7DC]">O(n)</span>
              <span className="text-xs text-[#6B4F2B] dark:text-[#E5D3B3]">
                Setiap 16 simpul dikunjungi tepat 1 kali.
              </span>
            </div>
          </div>
          <div className="bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] rounded-2xl px-5 py-3.5 shadow-warm">
            <div className="text-xs text-[#6B4F2B] dark:text-[#C9B28B]">Kompleksitas Ruang (Rekursi)</div>
            <div className="flex items-baseline gap-2.5 mt-0.5">
              <span className="font-mono text-xl font-bold text-[#3F2A14] dark:text-[#FEF7DC]">O(h)</span>
              <span className="text-xs text-[#6B4F2B] dark:text-[#E5D3B3]">
                Maks 6 stack frame di T4 (terburuk O(n) jika skewed).
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
