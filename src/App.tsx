/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Maximize2,
  Minimize2,
  Moon,
  Pause,
  Play,
  RotateCcw,
  StickyNote,
  Sun,
  X,
} from 'lucide-react';
import { Child65Side } from './data/treeT4';
import { SLIDES } from './data/presentationContent';
import { NailongMascot } from './components/NailongMascot';
import { SlideCover } from './components/slides/SlideCover';
import { SlideConcept } from './components/slides/SlideConcept';
import { TraversalSimulatorSlide } from './components/slides/TraversalSimulatorSlide';
import { SlideSummary } from './components/slides/SlideSummary';
import { SlideQuizQA } from './components/slides/SlideQuizQA';
import { SlideClosing } from './components/slides/SlideClosing';
import { PdfReferenceModal } from './components/PdfReferenceModal';

const TARGET_SECONDS = 10 * 60; // Target presentasi 10 menit

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function App() {
  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [child65Side, setChild65Side] = useState<Child65Side>('left');
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('nailong-theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [showNotes, setShowNotes] = useState<boolean>(false);
  const [showPdf, setShowPdf] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Timer presentasi
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  // Ref untuk kontrol Space play/pause simulasi di Slide 3-5
  const simTogglePlayRef = useRef<(() => void) | null>(null);

  // Sync Tailwind v4 `.dark` class di <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('nailong-theme', isDark ? 'dark' : 'light');
    } catch {
      // Abaikan jika localStorage dibatasi
    }
  }, [isDark]);

  // Tick timer presentasi
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  // Sync status fullscreen
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  const toggleChild65 = useCallback(() => {
    setChild65Side((prev) => (prev === 'left' ? 'right' : 'left'));
  }, []);

  const goPrev = useCallback(() => {
    setSlideIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const goNext = useCallback(() => {
    setSlideIndex((prev) => Math.min(SLIDES.length - 1, prev + 1));
  }, []);

  // Shortcut keyboard global presentasi
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isFormField =
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT');
      if (isFormField) return;

      if (e.key === 'Escape') {
        if (showPdf) setShowPdf(false);
        else if (showNotes) setShowNotes(false);
        return;
      }

      if (showPdf) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === ' ' && simTogglePlayRef.current) {
        // Hanya aktif pada slide simulasi 3-5 agar tidak mengganggu tombol fokus lainnya
        if (target?.tagName !== 'BUTTON') {
          e.preventDefault();
          simTogglePlayRef.current();
        }
      } else if (e.key.toLowerCase() === 'd') {
        setIsDark((p) => !p);
      } else if (e.key.toLowerCase() === 'n') {
        setShowNotes((p) => !p);
      } else if (e.key.toLowerCase() === 't') {
        toggleChild65();
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, showNotes, showPdf, toggleChild65, toggleFullscreen]);

  const activeSlide = SLIDES[slideIndex];
  const progressPct = ((slideIndex + 1) / SLIDES.length) * 100;
  const isOverTime = elapsedSec > TARGET_SECONDS;
  const isNearEndTime = elapsedSec >= TARGET_SECONDS - 60 && !isOverTime;

  const renderSlide = () => {
    switch (slideIndex) {
      case 0:
        return (
          <SlideCover
            onStart={() => setSlideIndex(1)}
            onJumpToSim={() => setSlideIndex(2)}
            onOpenPdf={() => setShowPdf(true)}
          />
        );
      case 1:
        return (
          <SlideConcept
            child65Side={child65Side}
            onToggleChild65={toggleChild65}
            isDark={isDark}
          />
        );
      case 2:
        return (
          <TraversalSimulatorSlide
            type="preorder"
            presenterLabel="Simulasi 1 · Presenter 1: Aah Hayatul Karimah"
            child65Side={child65Side}
            onToggleChild65={toggleChild65}
            isDark={isDark}
            onTogglePlayRef={simTogglePlayRef}
          />
        );
      case 3:
        return (
          <TraversalSimulatorSlide
            type="inorder"
            presenterLabel="Simulasi 2 · Presenter 2: Syifa Nur Fadhilah"
            child65Side={child65Side}
            onToggleChild65={toggleChild65}
            isDark={isDark}
            onTogglePlayRef={simTogglePlayRef}
          />
        );
      case 4:
        return (
          <TraversalSimulatorSlide
            type="postorder"
            presenterLabel="Simulasi 3 · Presenter 2: Syifa Nur Fadhilah"
            child65Side={child65Side}
            onToggleChild65={toggleChild65}
            isDark={isDark}
            onTogglePlayRef={simTogglePlayRef}
          />
        );
      case 5:
        return (
          <SlideSummary
            child65Side={child65Side}
            onToggleChild65={toggleChild65}
            onJumpToSlide={(idx) => setSlideIndex(idx)}
          />
        );
      case 6:
        return <SlideQuizQA />;
      case 7:
        return (
          <SlideClosing
            onRestart={() => setSlideIndex(0)}
            onJumpToSim={() => setSlideIndex(2)}
            onOpenPdf={() => setShowPdf(true)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen lg:h-screen flex flex-col overflow-x-hidden lg:overflow-hidden">
      {/* Top Bar (Bersih 3 Zona) */}
      <header className="shrink-0 h-14 px-4 sm:px-6 flex items-center justify-between gap-6 border-b border-[#FDE68A]/80 dark:border-[#4D3A26] bg-[#FFFDF2]/90 dark:bg-[#241B12]/90 backdrop-blur-md">
        {/* Zone 1: Brand Wordmark + Mini Maskot */}
        <button
          type="button"
          onClick={() => setSlideIndex(0)}
          className="inline-flex items-center gap-2 font-display font-bold text-lg text-[#3F2A14] dark:text-[#FEF7DC] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <NailongMascot mood="happy" size={30} label="Ikon Nailong" />
          <span>Nailong Kuning</span>
        </button>

        {/* Zone 2: Navigasi Slide Ringkas (Desktop) */}
        <nav
          aria-label="Navigasi bab presentasi"
          className="hidden lg:flex items-center gap-4 text-xs font-semibold"
        >
          {SLIDES.map((s) => {
            const active = s.id === slideIndex;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSlideIndex(s.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'text-[#3F2A14] dark:text-[#FACC15]'
                    : 'text-[#6B4F2B] dark:text-[#C9B28B] hover:text-[#3F2A14] dark:hover:text-[#FEF7DC]'
                }`}
              >
                {s.shortTitle}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[17px] h-[3px] rounded-t-full bg-[#F59E0B] dark:bg-[#FACC15]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Toggle Light / Warm Dark Mode */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => setIsDark((p) => !p)}
            aria-label={isDark ? 'Aktifkan mode Buttercream terang' : 'Aktifkan mode Cocoa gelap'}
            title="Ganti tema (Pintasan: D)"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] text-xs font-semibold text-[#3F2A14] dark:text-[#FEF7DC] hover:bg-[#FFF7D6] dark:hover:bg-[#3A2C1D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5 text-[#FACC15]" />
                <span>Terang</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#B45309]" />
                <span>Gelap</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Presentation Stage */}
      <main className="flex-1 min-h-0 px-4 sm:px-6 lg:px-8 py-4 overflow-y-auto lg:overflow-hidden flex flex-col">
        <div className="w-full max-w-[1440px] mx-auto flex-1 min-h-0 flex flex-col">
          {renderSlide()}
        </div>
      </main>

      {/* Speaker Notes Drawer (Opsional / Anti Baca Slide) */}
      {showNotes && (
        <aside
          aria-label="Catatan presenter"
          className="fixed bottom-16 right-4 z-40 w-[min(420px,calc(100vw-2rem))] bg-white dark:bg-[#2F2318] border-2 border-[#F59E0B] rounded-3xl p-4 shadow-warm animate-pop-soft"
        >
          <div className="flex items-start justify-between gap-2 pb-2 border-b border-[#FEF3C7] dark:border-[#4D3A26]">
            <div>
              <div className="text-xs font-semibold text-[#B45309] dark:text-[#FACC15]">
                Catatan Pembicara · {activeSlide.presenter} ({activeSlide.targetDuration})
              </div>
              <div className="font-display text-sm font-bold text-[#3F2A14] dark:text-[#FEF7DC]">
                {activeSlide.title}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowNotes(false)}
              aria-label="Tutup catatan presenter"
              className="p-1 rounded-lg hover:bg-[#FFF7D6] dark:hover:bg-[#3A2C1D] text-[#6B4F2B] dark:text-[#E5D3B3] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#3F2A14] dark:text-[#FEF7DC] list-disc list-inside">
            {activeSlide.speakerNotes.map((note, idx) => (
              <li key={idx}>{note}</li>
            ))}
          </ul>
          <div className="mt-2.5 pt-2 border-t border-[#FEF3C7] dark:border-[#4D3A26] text-[11px] font-semibold text-[#92400E] dark:text-[#FACC15]">
            Transisi: {activeSlide.transitionCue}
          </div>
        </aside>
      )}

      {/* Bottom Presenter Dock */}
      <footer className="shrink-0 relative border-t border-[#FDE68A]/80 dark:border-[#4D3A26] bg-[#FFFDF2]/95 dark:bg-[#241B12]/95 backdrop-blur-md">
        {/* Progress bar tipis di tepi atas dock */}
        <div className="absolute inset-x-0 top-0 h-[3px] bg-[#FEF3C7] dark:bg-[#3A2C1D]">
          <div
            className="h-full bg-[#F59E0B] dark:bg-[#FACC15] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="h-14 px-4 sm:px-6 flex items-center justify-between gap-3">
          {/* Kiri: Nomor Slide & Presenter Aktif */}
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono text-xs font-bold text-[#3F2A14] dark:text-[#FEF7DC] tabular-nums whitespace-nowrap shrink-0">
              {String(slideIndex + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
            </span>
            <span className="hidden md:inline text-xs text-[#6B4F2B] dark:text-[#C9B28B] truncate">
              {activeSlide.shortTitle} · {activeSlide.presenter}
            </span>
          </div>

          {/* Tengah: Navigasi Slide Sebelumnya / Berikutnya */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={goPrev}
              disabled={slideIndex === 0}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] text-xs font-semibold text-[#3F2A14] dark:text-[#FEF7DC] hover:bg-[#FFF7D6] dark:hover:bg-[#3A2C1D] disabled:opacity-35 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Sebelumnya</span>
            </button>

            <button
              type="button"
              onClick={goNext}
              disabled={slideIndex === SLIDES.length - 1}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#FFD43B] hover:bg-[#FACC15] text-[#3F2A14] text-xs font-bold disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="hidden sm:inline">Berikutnya</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Kanan: Timer Presentasi, Catatan, Fullscreen */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Timer */}
            <div
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border text-xs font-mono font-semibold tabular-nums ${
                isOverTime
                  ? 'bg-[#FEE2E2] border-[#FCA5A5] text-[#991B1B]'
                  : isNearEndTime
                    ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#92400E]'
                    : 'bg-white dark:bg-[#2F2318] border-[#FDE68A] dark:border-[#4D3A26] text-[#3F2A14] dark:text-[#FEF7DC]'
              }`}
              title="Timer Presentasi (target 10:00)"
            >
              <Clock className="w-3.5 h-3.5 hidden sm:inline" />
              <span>{formatClock(elapsedSec)}</span>
              <span className="hidden sm:inline opacity-55">/10:00</span>
              <button
                type="button"
                onClick={() => setTimerRunning((p) => !p)}
                aria-label={timerRunning ? 'Jeda timer' : 'Mulai timer'}
                className="p-0.5 rounded hover:bg-black/10 cursor-pointer"
              >
                {timerRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setElapsedSec(0);
                }}
                aria-label="Reset timer"
                className="p-0.5 rounded hover:bg-black/10 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowNotes((p) => !p)}
              aria-label="Tampilkan catatan pembicara"
              title="Catatan pembicara (Pintasan: N)"
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showNotes
                  ? 'bg-[#FFD43B] border-[#B45309] text-[#3F2A14]'
                  : 'bg-white dark:bg-[#2F2318] border-[#FDE68A] dark:border-[#4D3A26] text-[#3F2A14] dark:text-[#FEF7DC] hover:bg-[#FFF7D6] dark:hover:bg-[#3A2C1D]'
              }`}
            >
              <StickyNote className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Catatan</span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Keluar layar penuh' : 'Mode layar penuh'}
              title="Layar penuh proyektor (Pintasan: F)"
              className="p-1.5 rounded-xl bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] text-[#3F2A14] dark:text-[#FEF7DC] hover:bg-[#FFF7D6] dark:hover:bg-[#3A2C1D] transition-colors cursor-pointer"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </footer>

      {/* Modal Referensi PDF Soal Asli T4 */}
      <PdfReferenceModal isOpen={showPdf} onClose={() => setShowPdf(false)} />
    </div>
  );
}
