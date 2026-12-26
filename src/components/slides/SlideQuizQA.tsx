import React, { useState } from 'react';
import { ChevronDown, HelpCircle, RotateCcw, Sparkles } from 'lucide-react';
import { NailongMascot } from '../NailongMascot';
import { QA_CHALLENGE, QUIZ_QUESTIONS } from '../../data/presentationContent';

export const SlideQuizQA: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'quiz' | 'qa'>('quiz');
  const [qIdx, setQIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [openQaId, setOpenQaId] = useState<number | null>(1);

  const currentQ = QUIZ_QUESTIONS[qIdx];
  const selectedOpt = answers[currentQ.id];
  const isAnswered = selectedOpt !== undefined;
  const isCorrect = selectedOpt === currentQ.correctIndex;

  const totalAnswered = Object.keys(answers).length;
  const score = QUIZ_QUESTIONS.filter((q) => answers[q.id] === q.correctIndex).length;

  const handleSelectOption = (optionIndex: number) => {
    if (isAnswered) return;
    setAnswers((prev) => ({ ...prev, [currentQ.id]: optionIndex }));
  };

  const handleResetQuiz = () => {
    setAnswers({});
    setQIdx(0);
  };

  const mascotMood = !isAnswered ? 'think' : isCorrect ? 'celebrate' : 'happy';

  return (
    <div className="w-full h-full flex flex-col gap-4 animate-slide-in min-h-0">
      {/* Header + Segmented Tab */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#B45309] dark:text-[#FACC15]">
            Sesi Interaktif · Syifa Nur Fadhilah &amp; Aah Hayatul Karimah
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#3F2A14] dark:text-[#FEF7DC]">
            Mini Kuis Kelas &amp; Q&amp;A Challenge
          </h2>
        </div>

        <div className="inline-flex items-center p-1 rounded-2xl bg-[#FEF3C7] dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26]">
          <button
            type="button"
            onClick={() => setActiveTab('quiz')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'quiz'
                ? 'bg-[#FFD43B] text-[#3F2A14]'
                : 'text-[#6B4F2B] dark:text-[#E5D3B3]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Mini Kuis ({score}/{QUIZ_QUESTIONS.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('qa')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'qa'
                ? 'bg-[#FFD43B] text-[#3F2A14]'
                : 'text-[#6B4F2B] dark:text-[#E5D3B3]'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Bank Q&amp;A ({QA_CHALLENGE.length})</span>
          </button>
        </div>
      </div>

      {activeTab === 'quiz' ? (
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Kartu Kuis Utama */}
          <div className="lg:col-span-8 bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] rounded-3xl p-6 shadow-warm flex flex-col justify-between gap-5 overflow-y-auto">
            <div>
              {/* Navigasi Soal */}
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#FEF3C7] dark:border-[#4D3A26]">
                <div className="flex items-center gap-2">
                  {QUIZ_QUESTIONS.map((q, idx) => {
                    const ans = answers[q.id];
                    const done = ans !== undefined;
                    const right = ans === q.correctIndex;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setQIdx(idx)}
                        className={`w-9 h-9 rounded-xl font-mono text-sm font-bold border transition-colors cursor-pointer ${
                          qIdx === idx
                            ? 'bg-[#FFD43B] text-[#3F2A14] border-[#B45309]'
                            : done
                              ? right
                                ? 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]'
                                : 'bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]'
                              : 'bg-[#FFFDF2] dark:bg-[#241B12] text-[#6B4F2B] dark:text-[#E5D3B3] border-[#FDE68A] dark:border-[#4D3A26]'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B4F2B] dark:text-[#C9B28B] hover:text-[#3F2A14] dark:hover:text-[#FEF7DC] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Ulang Kuis</span>
                </button>
              </div>

              {/* Pertanyaan */}
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#3F2A14] dark:text-[#FEF7DC] mt-5 leading-snug">
                {currentQ.question}
              </h3>

              {/* Pilihan Jawaban */}
              <div className="grid grid-cols-1 gap-2.5 mt-5">
                {currentQ.options.map((opt, idx) => {
                  const chosen = selectedOpt === idx;
                  const rightOpt = idx === currentQ.correctIndex;
                  const letter = ['A', 'B', 'C', 'D'][idx];

                  let cls =
                    'bg-[#FFFDF2] dark:bg-[#241B12] border-[#FDE68A] dark:border-[#4D3A26] text-[#3F2A14] dark:text-[#FEF7DC] hover:bg-[#FFF7D6] dark:hover:bg-[#3A2C1D]';
                  if (isAnswered) {
                    if (rightOpt) {
                      cls = 'bg-[#DCFCE7] border-[#16A34A] text-[#14532D]';
                    } else if (chosen) {
                      cls = 'bg-[#FEE2E2] border-[#DC2626] text-[#7F1D1D]';
                    } else {
                      cls = 'bg-[#FFFDF2]/60 dark:bg-[#241B12]/60 border-[#FEF3C7] dark:border-[#4D3A26] text-[#6B4F2B]/70 dark:text-[#C9B28B]/60';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectOption(idx)}
                      disabled={isAnswered}
                      className={`w-full text-left px-4 py-3.5 rounded-2xl border-2 font-medium text-sm sm:text-base flex items-center gap-3 transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                    >
                      <span className="w-7 h-7 rounded-lg bg-white/80 dark:bg-[#3A2C1D]/70 border border-current/20 flex items-center justify-center font-mono text-xs font-bold shrink-0">
                        {letter}
                      </span>
                      <span className="flex-1">{opt}</span>
                      {isAnswered && rightOpt && (
                        <span className="text-xs font-bold whitespace-nowrap shrink-0">Benar ✓</span>
                      )}
                      {isAnswered && chosen && !rightOpt && (
                        <span className="text-xs font-bold whitespace-nowrap shrink-0">Salah ✕</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Penjelasan & Tombol Soal Berikutnya */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#FEF3C7] dark:border-[#4D3A26]">
              <p className="text-xs sm:text-sm text-[#6B4F2B] dark:text-[#E5D3B3] max-w-xl leading-relaxed">
                {isAnswered
                  ? currentQ.explanation
                  : 'Pilih salah satu jawaban di atas untuk melihat pembahasan instan dari Kelompok Nailong Kuning.'}
              </p>

              {qIdx < QUIZ_QUESTIONS.length - 1 && (
                <button
                  type="button"
                  onClick={() => setQIdx((p) => p + 1)}
                  className="px-4 py-2 rounded-xl bg-[#FFD43B] hover:bg-[#FACC15] text-[#3F2A14] font-semibold text-xs shadow-nailong whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Soal Berikutnya →
                </button>
              )}
            </div>
          </div>

          {/* Kartu Reaksi Maskot Nailong */}
          <div className="lg:col-span-4 bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] rounded-3xl p-6 shadow-warm flex flex-col items-center justify-center text-center gap-4">
            <div className="animate-pop-soft" key={`${qIdx}-${mascotMood}`}>
              <NailongMascot
                mood={mascotMood}
                size={150}
                label={
                  !isAnswered
                    ? 'Nailong sedang berpikir'
                    : isCorrect
                      ? 'Nailong merayakan jawaban benar'
                      : 'Nailong menyemangati untuk mencoba lagi'
                }
              />
            </div>

            <div>
              <h3 className="font-display text-xl font-bold text-[#3F2A14] dark:text-[#FEF7DC]">
                {!isAnswered
                  ? 'Ayo tebak bersama!'
                  : isCorrect
                    ? 'Mantap, tepat sekali!'
                    : 'Hampir benar, cek ya!'}
              </h3>
              <p className="text-xs sm:text-sm text-[#6B4F2B] dark:text-[#C9B28B] mt-1">
                Skor sementara:{' '}
                <strong className="font-mono text-[#3F2A14] dark:text-[#FACC15] tabular-nums">
                  {score} / {QUIZ_QUESTIONS.length}
                </strong>{' '}
                ({totalAnswered} terjawab)
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* Tab Bank Q&A Challenge Dosen */
        <div className="flex-1 min-h-0 overflow-y-auto pr-1 grid grid-cols-1 lg:grid-cols-2 gap-3 content-start">
          {QA_CHALLENGE.map((item) => {
            const isOpen = openQaId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white dark:bg-[#2F2318] border border-[#FDE68A] dark:border-[#4D3A26] rounded-3xl shadow-warm overflow-hidden self-start"
              >
                <button
                  type="button"
                  onClick={() => setOpenQaId(isOpen ? null : item.id)}
                  className="w-full text-left px-5 py-4 flex items-start justify-between gap-3 hover:bg-[#FFFDF2] dark:hover:bg-[#3A2C1D]/50 transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-xs font-semibold text-[#B45309] dark:text-[#FACC15] mb-1">
                      {item.tag} · Pertanyaan #{item.id}
                    </div>
                    <h3 className="font-display text-base font-bold text-[#3F2A14] dark:text-[#FEF7DC] leading-snug">
                      {item.question}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#6B4F2B] dark:text-[#FDE68A] shrink-0 mt-1 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-4 pt-1 border-t border-[#FEF3C7] dark:border-[#4D3A26] space-y-2 text-xs sm:text-sm leading-relaxed animate-slide-in">
                    <p className="font-semibold text-[#3F2A14] dark:text-[#FEF7DC]">
                      {item.shortAnswer}
                    </p>
                    <p className="text-[#6B4F2B] dark:text-[#E5D3B3]">{item.detail}</p>
                    <p className="text-xs text-[#92400E] dark:text-[#FACC15] bg-[#FFF7D6] dark:bg-[#241B12] rounded-xl px-3 py-2">
                      <strong>Insight tambahan:</strong> {item.insight}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
