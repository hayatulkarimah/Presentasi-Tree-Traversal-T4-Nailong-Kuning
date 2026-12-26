import React from 'react';
import { ExternalLink, X } from 'lucide-react';

interface PdfReferenceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PDF_URL = '/assets/aistudio/T4_c21c0bd5.pdf';

export const PdfReferenceModal: React.FC<PdfReferenceModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Referensi Soal Asli UAS 2026 T4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl h-[86vh] bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] rounded-3xl shadow-warm flex flex-col overflow-hidden animate-pop-soft"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#FEF3C7] dark:border-[#4D3A26]">
          <div>
            <h3 className="font-display text-lg font-bold text-[#3F2A14] dark:text-[#FEF7DC]">
              Dokumen Soal Asli — UAS 2026 (Kode T4)
            </h3>
            <p className="text-xs text-[#6B4F2B] dark:text-[#C9B28B]">
              Gunakan sebagai pembanding saat sesi Q&amp;A (khususnya posisi anak tunggal 65 di bawah 70).
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFFDF2] dark:bg-[#241B12] border border-[#FDE68A] dark:border-[#4D3A26] text-xs font-semibold text-[#3F2A14] dark:text-[#FEF7DC] hover:bg-[#FFF7D6] whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Tab Baru</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup jendela soal"
              className="p-2 rounded-xl hover:bg-[#FFF7D6] dark:hover:bg-[#3A2C1D] text-[#3F2A14] dark:text-[#FEF7DC] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-[#FFFDF2] dark:bg-[#241B12] p-2">
          <iframe
            src={PDF_URL}
            title="Pratinjau Soal UAS 2026 Kode T4"
            className="w-full h-full rounded-2xl border border-[#FDE68A] dark:border-[#4D3A26] bg-white"
          />
        </div>
      </div>
    </div>
  );
};
