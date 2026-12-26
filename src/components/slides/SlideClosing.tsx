import React from 'react';
import { FileText, Play, RotateCcw } from 'lucide-react';
import { NailongMascot } from '../NailongMascot';
import { TEAM_MEMBERS } from '../../data/presentationContent';

interface SlideClosingProps {
  onRestart: () => void;
  onJumpToSim: () => void;
  onOpenPdf: () => void;
}

const KEY_TAKEAWAYS = [
  {
    num: '01',
    title: 'Binary Tree Umum, Bukan BST',
    desc: 'Pohon T4 terdiri dari 16 simpul, 15 sisi, tinggi 5 (6 level), dan melanggar urutan BST pada cabang 3 > 1 serta 10 < 12.',
  },
  {
    num: '02',
    title: 'Tiga Strategi, Satu Rekursi',
    desc: 'Pre-order (salin), In-order (urutkan BST), dan Post-order (hapus/evaluasi) sama-sama berjalan dalam waktu O(n) dan ruang O(h).',
  },
  {
    num: '03',
    title: 'Kepekaan Posisi Anak Tunggal 65',
    desc: 'Hanya In-order yang berubah ketika anak tunggal 65 digeser dari kiri ke kanan dari 70 (65, 70 ↔ 70, 65).',
  },
];

export const SlideClosing: React.FC<SlideClosingProps> = ({
  onRestart,
  onJumpToSim,
  onOpenPdf,
}) => {
  return (
    <div className="w-full h-full flex items-center justify-center animate-slide-in">
      <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Kiri: Kesimpulan Tajam */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div>
            <p className="text-xs font-semibold text-[#B45309] dark:text-[#FACC15]">
              Penutup · Kelompok Nailong Kuning
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#3F2A14] dark:text-[#FEF7DC] leading-tight">
              Kesimpulan &amp; Terima Kasih
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {KEY_TAKEAWAYS.map((item) => (
              <div
                key={item.num}
                className="bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] rounded-2xl px-5 py-3.5 shadow-warm flex items-start gap-4"
              >
                <span className="font-mono text-sm font-bold text-[#B45309] dark:text-[#FACC15] pt-0.5 tabular-nums">
                  {item.num}
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-[#3F2A14] dark:text-[#FEF7DC]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6B4F2B] dark:text-[#E5D3B3] leading-relaxed mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Pembagian Peran Tim */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {TEAM_MEMBERS.map((m) => (
              <div
                key={m.nim}
                className="rounded-2xl bg-[#FFF7D6]/80 dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] px-4 py-3 text-xs"
              >
                <div className="flex items-center justify-between gap-2 font-semibold text-[#3F2A14] dark:text-[#FEF7DC]">
                  <span>{m.name}</span>
                  <span className="font-mono text-[#B45309] dark:text-[#FACC15]">{m.share}</span>
                </div>
                <div className="font-mono text-[11px] text-[#6B4F2B] dark:text-[#C9B28B] mt-0.5 tabular-nums">
                  {m.nim}
                </div>
                <div className="text-[#6B4F2B] dark:text-[#E5D3B3] mt-1 leading-snug">
                  {m.sections}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Kanan: Maskot & Tombol Aksi */}
        <div className="lg:col-span-5 bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] rounded-3xl p-6 shadow-warm flex flex-col items-center text-center gap-4">
          <div className="animate-float-gentle">
            <NailongMascot mood="celebrate" size={160} label="Maskot Nailong Kuning mengucapkan terima kasih" />
          </div>

          <div>
            <h3 className="font-display text-2xl font-bold text-[#3F2A14] dark:text-[#FEF7DC]">
              Wassalamu&apos;alaikum Wr. Wb.
            </h3>
            <p className="text-xs sm:text-sm text-[#6B4F2B] dark:text-[#E5D3B3] mt-1">
              Terima kasih kepada <strong className="text-[#3F2A14] dark:text-[#FEF7DC]">Elan Suherlan, M.Si</strong> dan seluruh rekan Teknik Informatika Universitas YARSI.
            </p>
          </div>

          <div className="w-full flex flex-col gap-2 pt-2">
            <button
              type="button"
              onClick={onRestart}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#FFD43B] hover:bg-[#FACC15] text-[#3F2A14] font-display font-semibold text-sm shadow-nailong cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi dari Awal</span>
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onJumpToSim}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-2xl bg-[#FFFDF2] dark:bg-[#241B12] border border-[#FDE68A] dark:border-[#4D3A26] hover:bg-[#FFF7D6] dark:hover:bg-[#3A2C1D] text-xs font-semibold text-[#3F2A14] dark:text-[#FEF7DC] cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 text-[#D97706] dark:text-[#FACC15]" />
                <span>Simulasi</span>
              </button>
              <button
                type="button"
                onClick={onOpenPdf}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-2xl bg-[#FFFDF2] dark:bg-[#241B12] border border-[#FDE68A] dark:border-[#4D3A26] hover:bg-[#FFF7D6] dark:hover:bg-[#3A2C1D] text-xs font-semibold text-[#3F2A14] dark:text-[#FEF7DC] cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-[#D97706] dark:text-[#FACC15]" />
                <span>Soal PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
