import React from 'react';
import { ArrowRight, FileText, Play } from 'lucide-react';
import { NailongMascot } from '../NailongMascot';
import { TEAM_MEMBERS } from '../../data/presentationContent';

interface SlideCoverProps {
  onStart: () => void;
  onJumpToSim: () => void;
  onOpenPdf: () => void;
}

export const SlideCover: React.FC<SlideCoverProps> = ({
  onStart,
  onJumpToSim,
  onOpenPdf,
}) => {
  return (
    <div className="w-full h-full flex items-center justify-center animate-slide-in">
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-2">
        {/* Kolom Kiri: Judul Utama & Aksi */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="text-sm font-semibold text-[#92400E] dark:text-[#FDE68A] tracking-wide flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>UAS 2026 Matematika Diskret</span>
            <span aria-hidden="true">·</span>
            <span>Kode T4</span>
            <span aria-hidden="true">·</span>
            <span>Teknik Informatika</span>
          </div>

          <h1
            className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.08] text-[#3F2A14] dark:text-[#FEF7DC]"
            style={{ textWrap: 'balance' }}
          >
            Simulasi{' '}
            <span className="relative inline-block">
              <span className="relative z-10">Tree Traversal</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-1 h-3.5 bg-[#FFD43B] dark:bg-[#FACC15]/35 -z-0 rounded-full"
              />
            </span>
            <br />
            Pohon Biner T4
          </h1>

          <p className="text-base sm:text-lg text-[#6B4F2B] dark:text-[#E5D3B3] max-w-xl leading-relaxed">
            Demonstrasi interaktif rekursif <strong className="text-[#3F2A14] dark:text-[#FEF7DC]">Pre-order</strong>,{' '}
            <strong className="text-[#3F2A14] dark:text-[#FEF7DC]">In-order</strong>, dan{' '}
            <strong className="text-[#3F2A14] dark:text-[#FEF7DC]">Post-order</strong> lengkap dengan visualisasi call stack, kuis kelas, dan bank Q&amp;A.
          </p>

          <div className="text-xs sm:text-sm text-[#6B4F2B] dark:text-[#C9B28B] flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span>Fakultas Teknologi Informasi, Universitas YARSI</span>
            <span aria-hidden="true">·</span>
            <span>Dosen: Elan Suherlan, M.Si</span>
          </div>

          {/* Tombol Aksi Utama */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onStart}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-2xl bg-[#FFD43B] hover:bg-[#FACC15] text-[#3F2A14] font-display font-semibold text-base shadow-nailong transition-transform duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Mulai Presentasi</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={onJumpToSim}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] text-[#3F2A14] dark:text-[#FEF7DC] hover:bg-[#FFF7D6] dark:hover:bg-[#3A2C1D] font-semibold text-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-4 h-4 text-[#D97706] dark:text-[#FACC15]" />
              <span>Langsung ke Simulasi</span>
            </button>

            <button
              type="button"
              onClick={onOpenPdf}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl text-[#6B4F2B] dark:text-[#E5D3B3] hover:text-[#3F2A14] dark:hover:text-[#FEF7DC] hover:bg-[#FFF7D6]/80 dark:hover:bg-[#2F2318] font-semibold text-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Lihat Soal PDF</span>
            </button>
          </div>
        </div>

        {/* Kolom Kanan: Maskot Nailong & Kartu Kelompok */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] rounded-3xl p-6 shadow-warm flex flex-col items-center text-center gap-3">
            <div className="animate-float-gentle">
              <NailongMascot mood="wave" size={148} label="Maskot Kelompok Nailong Kuning melambai" />
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-[#3F2A14] dark:text-[#FEF7DC]">
                Kelompok Nailong Kuning
              </h2>
              <p className="text-xs text-[#6B4F2B] dark:text-[#C9B28B] mt-0.5 tabular-nums">
                16 Simpul · 15 Sisi · Target Durasi 8–10 Menit
              </p>
            </div>

            <div className="w-full pt-3 border-t border-[#FEF3C7] dark:border-[#4D3A26] grid grid-cols-1 gap-2.5 text-left">
              {TEAM_MEMBERS.map((member) => (
                <div
                  key={member.nim}
                  className="rounded-2xl bg-[#FFFDF2] dark:bg-[#241B12] border border-[#FDE68A] dark:border-[#4D3A26] px-4 py-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#B45309] dark:text-[#FACC15]">
                      {member.role}
                    </div>
                    <div className="font-semibold text-sm sm:text-base text-[#3F2A14] dark:text-[#FEF7DC] truncate">
                      {member.name}
                    </div>
                  </div>
                  <div className="font-mono text-xs sm:text-sm font-semibold text-[#6B4F2B] dark:text-[#FDE68A] tabular-nums whitespace-nowrap shrink-0">
                    {member.nim}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
