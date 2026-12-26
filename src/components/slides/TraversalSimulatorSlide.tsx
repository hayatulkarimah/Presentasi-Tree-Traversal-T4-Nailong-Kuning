import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  FastForward,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import { TreeCanvas } from '../TreeCanvas';
import {
  Child65Side,
  PSEUDOCODE,
  TraversalType,
  generateTraversalSteps,
} from '../../data/treeT4';
import { TRAVERSAL_META } from '../../data/presentationContent';

interface TraversalSimulatorSlideProps {
  type: TraversalType;
  presenterLabel: string;
  child65Side: Child65Side;
  onToggleChild65: () => void;
  isDark: boolean;
  onTogglePlayRef?: React.MutableRefObject<(() => void) | null>;
}

const SPEED_OPTIONS = [
  { label: '0.5×', ms: 1050 },
  { label: '1×', ms: 560 },
  { label: '2×', ms: 260 },
];

export const TraversalSimulatorSlide: React.FC<TraversalSimulatorSlideProps> = ({
  type,
  presenterLabel,
  child65Side,
  onToggleChild65,
  isDark,
  onTogglePlayRef,
}) => {
  const [simMode, setSimMode] = useState<'detail' | 'compact'>('detail');
  const [speedMs, setSpeedMs] = useState<number>(560);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [stepIdx, setStepIdx] = useState<number>(0);

  const steps = useMemo(
    () => generateTraversalSteps(type, child65Side, simMode),
    [type, child65Side, simMode]
  );

  const meta = TRAVERSAL_META[type];
  const pseudo = PSEUDOCODE[type];
  const currentStep = steps[Math.min(stepIdx, steps.length - 1)];

  // Reset saat mode atau tipe traversal berubah
  useEffect(() => {
    setIsPlaying(false);
    setStepIdx(0);
  }, [type, simMode]);

  // Saat posisi anak 65 diubah, pastikan index tetap valid
  useEffect(() => {
    setStepIdx((prev) => Math.min(prev, Math.max(0, steps.length - 1)));
  }, [steps.length]);

  // Auto-play timer
  useEffect(() => {
    if (!isPlaying) return;
    if (stepIdx >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
    }, speedMs);
    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIdx, steps.length, speedMs]);

  // Ekspos kontrol Play/Pause ke keyboard Space global
  useEffect(() => {
    if (!onTogglePlayRef) return;
    onTogglePlayRef.current = () => {
      setIsPlaying((prev) => {
        if (!prev && stepIdx >= steps.length - 1) {
          setStepIdx(0);
          return true;
        }
        return !prev;
      });
    };
    return () => {
      onTogglePlayRef.current = null;
    };
  }, [onTogglePlayRef, stepIdx, steps.length]);

  const handlePlayToggle = () => {
    if (!isPlaying && stepIdx >= steps.length - 1) {
      setStepIdx(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((p) => !p);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStepIdx(0);
  };

  const handleJumpEnd = () => {
    setIsPlaying(false);
    setStepIdx(steps.length - 1);
  };

  const handleClickOutputNode = (nodeId: number) => {
    setIsPlaying(false);
    const target = steps.findIndex((s) => s.type === 'visit' && s.nodeId === nodeId);
    if (target >= 0) setStepIdx(target);
  };

  return (
    <div className="w-full h-full flex flex-col gap-3 animate-slide-in min-h-0">
      {/* Bar Judul Ringkas */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold text-[#B45309] dark:text-[#FACC15]">
            {presenterLabel} · {meta.orderLabel}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#3F2A14] dark:text-[#FEF7DC] leading-tight">
            Simulasi Rekursif {meta.name}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Segmented Mode Detail vs Cetak */}
          <div className="inline-flex items-center p-1 rounded-xl bg-[#FEF3C7] dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26]">
            <button
              type="button"
              onClick={() => setSimMode('detail')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                simMode === 'detail'
                  ? 'bg-[#FFD43B] text-[#3F2A14]'
                  : 'text-[#6B4F2B] dark:text-[#E5D3B3] hover:text-[#3F2A14]'
              }`}
            >
              Detail Rekursif
            </button>
            <button
              type="button"
              onClick={() => setSimMode('compact')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                simMode === 'compact'
                  ? 'bg-[#FFD43B] text-[#3F2A14]'
                  : 'text-[#6B4F2B] dark:text-[#E5D3B3] hover:text-[#3F2A14]'
              }`}
            >
              Cetak Cepat (16)
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleChild65}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] hover:bg-[#FFF7D6] dark:hover:bg-[#3A2C1D] text-xs font-semibold text-[#3F2A14] dark:text-[#FEF7DC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeftRight className="w-3.5 h-3.5 text-[#D97706] dark:text-[#FACC15]" />
            <span>65: {child65Side === 'left' ? 'Kiri' : 'Kanan'}</span>
          </button>
        </div>
      </div>

      {/* Panggung Utama 2 Zona */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Kiri: Diagram Tree Live */}
        <div className="lg:col-span-7 xl:col-span-8 bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] rounded-3xl p-4 shadow-warm flex flex-col min-h-[320px]">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#FEF3C7] dark:border-[#4D3A26] text-xs">
            <span className="font-semibold text-[#3F2A14] dark:text-[#FEF7DC]">
              {currentStep.message}
            </span>
            <span className="font-mono text-[#6B4F2B] dark:text-[#FDE68A] tabular-nums whitespace-nowrap shrink-0">
              Langkah {stepIdx + 1}/{steps.length}
            </span>
          </div>

          <div className="flex-1 min-h-0 py-1">
            <TreeCanvas
              child65Side={child65Side}
              activeNodeId={currentStep.nodeId}
              activeStepType={currentStep.type}
              stackIds={currentStep.stack}
              visitedOrder={currentStep.visitedOrder}
              activeEdge={currentStep.activeEdge}
              onSelectNode={handleClickOutputNode}
              isDark={isDark}
            />
          </div>

          {/* Legenda Status Dual-Coded (Teks + Warna) */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#FEF3C7] dark:border-[#4D3A26] text-xs text-[#6B4F2B] dark:text-[#C9B28B]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#FFFFFF] dark:bg-[#3A2C1D] border-2 border-[#E3B84F]" />
                Belum dikunjungi
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#FEF3C7] border-2 border-[#F59E0B] border-dashed" />
                Di Call Stack
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#FFD43B] border-2 border-[#B45309]" />
                Sudah dicetak (#)
              </span>
            </div>
            {type === 'inorder' && (
              <span className="font-semibold text-[#92400E] dark:text-[#FACC15]">
                {child65Side === 'left' ? 'Mode Default: 65, 70' : 'Alternatif: 70, 65'}
              </span>
            )}
          </div>
        </div>

        {/* Kanan: Pseudocode, Call Stack, & Kegunaan Praktis */}
        <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-3 min-h-0 overflow-y-auto pr-0.5">
          {/* Pseudocode Rekursif */}
          <div className="bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] rounded-3xl p-4 shadow-warm">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-display text-sm font-bold text-[#3F2A14] dark:text-[#FEF7DC]">
                Logika Rekursif
              </h3>
              <span className="text-xs font-semibold text-[#B45309] dark:text-[#FACC15]">
                {pseudo.shortRule}
              </span>
            </div>
            <pre className="rounded-2xl bg-[#FFFDF2] dark:bg-[#241B12] border border-[#FDE68A] dark:border-[#4D3A26] p-3 font-mono text-xs leading-6 overflow-x-auto">
              {pseudo.lines.map((line, i) => {
                const isLineActive = currentStep.activeLine === i + 1;
                return (
                  <div
                    key={i}
                    className={`px-2 rounded-lg transition-colors duration-150 ${
                      isLineActive
                        ? 'bg-[#FFD43B] text-[#3F2A14] font-bold'
                        : 'text-[#6B4F2B] dark:text-[#E5D3B3]'
                    }`}
                  >
                    {line}
                  </div>
                );
              })}
            </pre>
          </div>

          {/* Mini Call Stack Visual */}
          <div className="bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] rounded-3xl p-4 shadow-warm">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-display text-sm font-bold text-[#3F2A14] dark:text-[#FEF7DC]">
                Call Stack Aktif
              </h3>
              <span className="font-mono text-xs text-[#6B4F2B] dark:text-[#FDE68A] tabular-nums">
                Tinggi: {currentStep.stack.length} frame (maks 6)
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 min-h-[34px] items-center">
              {currentStep.stack.length === 0 ? (
                <span className="text-xs text-[#6B4F2B] dark:text-[#C9B28B]">Stack kosong</span>
              ) : (
                currentStep.stack.map((id, idx) => {
                  const isTop = idx === currentStep.stack.length - 1;
                  return (
                    <span
                      key={`${id}-${idx}`}
                      className={`font-mono text-xs font-semibold px-2.5 py-1 rounded-xl border transition-colors tabular-nums ${
                        isTop
                          ? 'bg-[#FFD43B] text-[#3F2A14] border-[#B45309]'
                          : 'bg-[#FFFDF2] dark:bg-[#241B12] text-[#6B4F2B] dark:text-[#E5D3B3] border-[#FDE68A] dark:border-[#4D3A26]'
                      }`}
                    >
                      {pseudo.fnName}({id})
                    </span>
                  );
                })
              )}
            </div>
          </div>

          {/* Kegunaan Praktis */}
          <div className="bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] rounded-3xl p-4 shadow-warm flex-1">
            <h3 className="font-display text-sm font-bold text-[#3F2A14] dark:text-[#FEF7DC] mb-2">
              Kegunaan Praktis {meta.name}
            </h3>
            <div className="divide-y divide-[#FEF3C7] dark:divide-[#4D3A26]">
              {meta.uses.map((use) => (
                <div key={use.title} className="py-1.5 text-xs">
                  <div className="font-semibold text-[#3F2A14] dark:text-[#FEF7DC]">
                    {use.title}
                  </div>
                  <div className="text-[#6B4F2B] dark:text-[#C9B28B] leading-snug">
                    {use.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bar Kontrol Playback & Urutan Output */}
      <div className="bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] rounded-2xl px-4 py-2.5 shadow-warm flex flex-col xl:flex-row xl:items-center gap-3">
        {/* Tombol Playback */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset simulasi"
            className="p-2 rounded-xl hover:bg-[#FFF7D6] dark:hover:bg-[#3A2C1D] text-[#3F2A14] dark:text-[#FEF7DC] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((p) => Math.max(0, p - 1));
            }}
            disabled={stepIdx === 0}
            aria-label="Langkah sebelumnya"
            className="p-2 rounded-xl hover:bg-[#FFF7D6] dark:hover:bg-[#3A2C1D] text-[#3F2A14] dark:text-[#FEF7DC] disabled:opacity-35 transition-colors cursor-pointer"
          >
            <SkipBack className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handlePlayToggle}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FFD43B] hover:bg-[#FACC15] text-[#3F2A14] font-semibold text-xs shadow-nailong transition-transform whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Jeda' : stepIdx >= steps.length - 1 ? 'Ulang' : 'Putar'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((p) => Math.min(steps.length - 1, p + 1));
            }}
            disabled={stepIdx >= steps.length - 1}
            aria-label="Langkah berikutnya"
            className="p-2 rounded-xl hover:bg-[#FFF7D6] dark:hover:bg-[#3A2C1D] text-[#3F2A14] dark:text-[#FEF7DC] disabled:opacity-35 transition-colors cursor-pointer"
          >
            <SkipForward className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleJumpEnd}
            aria-label="Lompat ke hasil akhir"
            title="Lompat ke hasil akhir"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#FFFDF2] dark:bg-[#241B12] border border-[#FDE68A] dark:border-[#4D3A26] hover:bg-[#FFF7D6] dark:hover:bg-[#3A2C1D] text-xs font-semibold text-[#3F2A14] dark:text-[#FEF7DC] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FastForward className="w-3.5 h-3.5" />
            <span>Akhir</span>
          </button>

          <div className="flex items-center gap-0.5 ml-1 pl-2 border-l border-[#FEF3C7] dark:border-[#4D3A26]">
            {SPEED_OPTIONS.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => setSpeedMs(opt.ms)}
                className={`px-2 py-1 rounded-lg font-mono text-xs font-semibold cursor-pointer ${
                  speedMs === opt.ms
                    ? 'bg-[#3F2A14] text-[#FFD43B] dark:bg-[#FACC15] dark:text-[#3F2A14]'
                    : 'text-[#6B4F2B] dark:text-[#C9B28B] hover:bg-[#FFF7D6] dark:hover:bg-[#3A2C1D]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Strip Output Traversal */}
        <div className="flex-1 min-w-0 flex items-center gap-2 overflow-x-auto pb-0.5">
          <span className="text-xs font-semibold text-[#6B4F2B] dark:text-[#C9B28B] whitespace-nowrap shrink-0">
            Output ({currentStep.visitedOrder.length}/16):
          </span>
          <div className="flex items-center gap-1">
            {currentStep.visitedOrder.length === 0 ? (
              <span className="text-xs text-[#6B4F2B]/70 dark:text-[#C9B28B]/70 italic">
                Tekan Putar atau Langkah Berikutnya...
              </span>
            ) : (
              currentStep.visitedOrder.map((val, idx) => {
                const isJustVisited = currentStep.type === 'visit' && currentStep.nodeId === val;
                const isDiffPair = type === 'inorder' && (val === 65 || val === 70);
                return (
                  <button
                    key={`${val}-${idx}`}
                    type="button"
                    onClick={() => handleClickOutputNode(val)}
                    title={`Lompat ke cetak ${val} (#${idx + 1})`}
                    className={`font-mono text-xs font-bold px-2 py-1 rounded-lg border tabular-nums transition-transform cursor-pointer whitespace-nowrap shrink-0 ${
                      isJustVisited
                        ? 'bg-[#FFD43B] text-[#3F2A14] border-[#B45309] scale-105'
                        : isDiffPair
                          ? 'bg-[#FEF3C7] dark:bg-[#4F391D] text-[#92400E] dark:text-[#FDE68A] border-[#F59E0B]'
                          : 'bg-[#FFFDF2] dark:bg-[#241B12] text-[#3F2A14] dark:text-[#FEF7DC] border-[#FDE68A] dark:border-[#4D3A26]'
                    }`}
                  >
                    {val}
                  </button>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
