import React, { useState, useTransition } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Play, 
  HelpCircle, 
  CheckCircle, 
  XCircle, 
  User, 
  Bookmark, 
  Award, 
  ArrowRight, 
  Sparkles,
  Volume2,
  RefreshCw,
  Clock
} from "lucide-react";
import { Question, QuizAttempt } from "../types";
import { quizQuestions } from "../data/questions";
import { playClick, playCorrect, playWrong, playSuccess, playVoice } from "../utils/audio";

interface KuisProps {
  studentName?: string;
  studentClass?: string;
  onSaveIdentity: (name: string, cls: string) => void;
  onQuizComplete: (attempt: QuizAttempt) => void;
  onNavigate: (section: string) => void;
}

export default function Kuis({ 
  studentName, 
  studentClass, 
  onSaveIdentity, 
  onQuizComplete, 
  onNavigate 
}: KuisProps) {
  // Input state
  const [inputName, setInputName] = useState(studentName || "");
  const [inputClass, setInputClass] = useState(studentClass || "");
  const [isStarted, setIsStarted] = useState(false);

  // Quiz state
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string | string[]>>({});
  const [selectedMultiOptions, setSelectedMultiOptions] = useState<string[]>([]);
  const [answeredStates, setAnsweredStates] = useState<Record<number, { isCorrect: boolean; isAnswered: boolean }>>({});
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [isPending, startTransition] = useTransition();

  const currentQuestion = quizQuestions[currentIdx];

  const handleStartQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    playClick();
    if (inputName.trim() === "" || inputClass.trim() === "") {
      alert("Silakan masukkan nama dan kelas terlebih dahulu!");
      return;
    }
    onSaveIdentity(inputName.trim(), inputClass.trim());
    setIsStarted(true);
    setCurrentIdx(0);
    setAnswers({});
    setSelectedMultiOptions([]);
    setAnsweredStates({});
    setCorrectCount(0);
    setWrongCount(0);
    setQuizFinished(false);
  };

  const handleSpeakQuestion = () => {
    playClick();
    if (currentQuestion) {
      playVoice(currentQuestion.question);
    }
  };

  const handleSelectOption = (option: string) => {
    if (answeredStates[currentQuestion.id]?.isAnswered) return; // already answered

    const correctAns = currentQuestion.answer as string;
    const isCorrect = option === correctAns;

    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: option }));
    setAnsweredStates((prev) => ({
      ...prev,
      [currentQuestion.id]: { isAnswered: true, isCorrect }
    }));

    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      playCorrect();
    } else {
      setWrongCount((w) => w + 1);
      playWrong();
    }
  };

  const handleToggleMultiOption = (option: string) => {
    if (answeredStates[currentQuestion.id]?.isAnswered) return;

    setSelectedMultiOptions((prev) => {
      if (prev.includes(option)) {
        return prev.filter((o) => o !== option);
      } else {
        return [...prev, option];
      }
    });
    playClick();
  };

  const handleSubmitMultiAnswer = () => {
    if (answeredStates[currentQuestion.id]?.isAnswered) return;
    if (selectedMultiOptions.length === 0) {
      alert("Silakan pilih minimal satu jawaban!");
      return;
    }

    const correctAns = currentQuestion.answer as string[];
    // To match choice, let's verify both sorted arrays are identical
    const sortedUser = [...selectedMultiOptions].sort();
    const sortedCorrect = [...correctAns].sort();
    const isCorrect = JSON.stringify(sortedUser) === JSON.stringify(sortedCorrect);

    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: selectedMultiOptions }));
    setAnsweredStates((prev) => ({
      ...prev,
      [currentQuestion.id]: { isAnswered: true, isCorrect }
    }));

    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      playCorrect();
    } else {
      setWrongCount((w) => w + 1);
      playWrong();
    }
  };

  const handleNext = () => {
    playClick();
    if (currentIdx < quizQuestions.length - 1) {
      startTransition(() => {
        setCurrentIdx((prev) => prev + 1);
        setSelectedMultiOptions([]);
      });
    } else {
      // Quiz complete!
      const total = quizQuestions.length; // 45
      const calculatedScore = Math.round((correctCount / total) * 100);

      const newAttempt: QuizAttempt = {
        id: Math.random().toString(36).substr(2, 9),
        date: new Date().toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        }),
        score: calculatedScore,
        correctCount,
        wrongCount,
        totalQuestions: total
      };

      onQuizComplete(newAttempt);
      setQuizFinished(true);
      playSuccess();
    }
  };

  const handleRestartQuiz = () => {
    playClick();
    setCurrentIdx(0);
    setAnswers({});
    setSelectedMultiOptions([]);
    setAnsweredStates({});
    setCorrectCount(0);
    setWrongCount(0);
    setQuizFinished(false);
  };

  const handleGoToCertificate = () => {
    playClick();
    onNavigate("sertifikat");
  };

  return (
    <div className="max-w-4xl mx-auto px-2 text-left">
      <AnimatePresence mode="wait">
        
        {/* --- REGISTRATION INPUT VIEW (Nama & Kelas) --- */}
        {!isStarted && (
          <motion.div
            key="registration"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white rounded-[32px] p-8 border border-black/5 shadow-sm max-w-md mx-auto text-center space-y-6"
          >
            <div className="space-y-2">
              <div className="w-16 h-16 bg-[#dbeafe] text-[#1e3a8a] rounded-full flex items-center justify-center mx-auto border border-[#dbeafe] shadow-sm">
                <Award className="w-8 h-8 text-[#1e3a8a]" />
              </div>
              <h2 className="text-2xl font-black text-[#1e3a8a]">Ujian Kuis My School</h2>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Silakan masukkan Nama Lengkap dan Kelasmu sebelum melaju ke tantangan kuis 45 soal Bahasa Inggris.
              </p>
            </div>

            <form onSubmit={handleStartQuiz} className="space-y-4">
              <div className="space-y-1.5 text-left">
                <label className="text-xs font-extrabold text-[#1e3a8a] flex items-center gap-1.5">
                  <User className="w-4 h-4 text-[#1e3a8a]/60" /> NAMA LENGKAP SISWA
                </label>
                <input
                  id="input-student-name"
                  type="text"
                  required
                  placeholder="Contoh: Budi Santoso"
                  value={inputName}
                  onChange={(e) => setInputName(e.target.value)}
                  className="w-full px-4 py-3 bg-[#f3f4f6] text-[#1e3a8a] border border-black/5 rounded-2xl focus:border-[#1e3a8a] focus:bg-white outline-none transition-all font-semibold"
                />
              </div>

              <div className="space-y-1.5 text-left">
                <label className="text-xs font-extrabold text-[#1e3a8a] flex items-center gap-1.5">
                  <Bookmark className="w-4 h-4 text-[#1e3a8a]/60" /> KELAS (EX: 3A)
                </label>
                <input
                  id="input-student-class"
                  type="text"
                  required
                  placeholder="Contoh: III (Tiga)"
                  value={inputClass}
                  onChange={(e) => setInputClass(e.target.value)}
                  className="w-full px-4 py-3 bg-[#f3f4f6] text-[#1e3a8a] border border-black/5 rounded-2xl focus:border-[#1e3a8a] focus:bg-white outline-none transition-all font-semibold"
                />
              </div>

              <button
                id="btn-start-quiz"
                type="submit"
                className="w-full py-4 bg-[#fde047] hover:bg-yellow-350 text-[#1e3a8a] rounded-2xl font-black text-lg flex items-center justify-center gap-2 shadow-sm transition-transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <Play className="w-5 h-5 fill-current" /> Mulai Ujian Kuis!
              </button>
            </form>
          </motion.div>
        )}

        {/* --- ACTIVE QUIZ PLAYGROUND VIEW --- */}
        {isStarted && !quizFinished && (
          <motion.div
            key="quiz-playground"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="bg-white rounded-[32px] p-6 border border-black/5 shadow-sm space-y-6"
          >
            {/* Header / Progress indicators */}
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-slate-100 pb-4">
              <div className="space-y-1">
                <span className="text-xs font-mono font-black text-[#1e3a8a] bg-[#dbeafe] px-2.5 py-1 rounded-full uppercase tracking-wider">
                  SOAL {currentIdx + 1} DARI {quizQuestions.length}
                </span>
                <p className="text-xs text-slate-500 font-medium">
                  Kerjakan dengan teliti. Selamat berjuang, {studentName || inputName}!
                </p>
              </div>

              {/* Graphical Top-Right Progress Bar inside Card */}
              <div className="flex items-center gap-3 w-full sm:w-48 text-xs font-bold text-[#1e3a8a]">
                <span className="shrink-0">{currentIdx + 1}/{quizQuestions.length}</span>
                <div className="w-full bg-[#f3f4f6] rounded-full h-3 overflow-hidden border border-black/5">
                  <div 
                    className="bg-[#1e3a8a] h-full rounded-full transition-all duration-350"
                    style={{ width: `${((currentIdx + 1) / quizQuestions.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* If has story text context, render nicely styled reading card */}
            {currentQuestion.textContext && (
              <div className="bg-[#fdf2f8] border border-pink-200/50 p-4 rounded-2xl text-[#1e3a8a] space-y-2 relative shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-pink-700 bg-pink-100 px-2 py-0.5 rounded uppercase tracking-wider">
                    📖 Baca Teks Di Bawah Ini!
                  </span>
                  
                  <button
                    onClick={() => playVoice(currentQuestion.textContext!)}
                    className="px-2 py-1 bg-pink-200/50 rounded text-[10px] hover:bg-pink-200 font-bold text-pink-900 flex items-center gap-1 cursor-pointer border border-pink-300/30"
                  >
                    <Volume2 className="w-3 h-3" /> Bacakan Teks
                  </button>
                </div>
                <p id="story-block" className="text-sm font-semibold italic text-slate-700 leading-relaxed font-serif">
                  "{currentQuestion.textContext}"
                </p>
              </div>
            )}

            {/* Question Text */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  {currentQuestion.isMultipleChoice ? "PILIH BANYAK JAWABAN (MULTI-SELECT)" : "PILIH SATU JAWABAN JAWABAN (SINGLE-CHOICE)"}
                </span>
                
                <button
                  onClick={handleSpeakQuestion}
                  className="px-3 py-1 bg-[#dbeafe] border-[#1e3a8a]/10 border-b hover:bg-blue-100 rounded-xl text-xs font-bold text-[#1e3a8a] flex items-center gap-1 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Dengarkan Soal
                </button>
              </div>
              <p className="text-lg font-black text-[#1e3a8a] leading-snug">
                {currentQuestion.id}. {currentQuestion.question}
              </p>
            </div>

            {/* OPTIONS PANEL */}
            <div className={`mt-4 ${isPending ? "opacity-50" : ""}`}>
              {/* If Single Select Choice Option */}
              {!currentQuestion.isMultipleChoice && (
                <div id="choices-grid" className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {currentQuestion.options.map((opt, oIdx) => {
                    const optionLetters = ["a", "b", "c", "d"];
                    const letter = optionLetters[oIdx];
                    const userSelected = answers[currentQuestion.id];
                    const hasUserAnswered = !!answeredStates[currentQuestion.id]?.isAnswered;
                    const isPerfectAns = currentQuestion.answer === opt;

                    let choiceStyle = "border-slate-200 bg-white hover:bg-[#dbeafe] hover:border-[#1e3a8a] cursor-pointer text-slate-700 shadow-sm";
                    if (hasUserAnswered) {
                      if (userSelected === opt) {
                        choiceStyle = isPerfectAns
                          ? "bg-emerald-50 border-emerald-400 text-emerald-800 font-bold"
                          : "bg-rose-50 border-rose-400 text-rose-800 font-bold";
                      } else if (isPerfectAns) {
                        choiceStyle = "bg-[#dbeafe] border-[#1e3a8a] text-[#1e3a8a] font-bold opacity-80 animate-pulse";
                      } else {
                        choiceStyle = "bg-[#f3f4f6] border-slate-100 text-slate-300 opacity-40 cursor-not-allowed";
                      }
                    }

                    return (
                      <button
                        key={opt}
                        id={`choice-btn-${letter}`}
                        disabled={hasUserAnswered}
                        onClick={() => handleSelectOption(opt)}
                        className={`p-4 rounded-xl border-2 transition-all text-left flex items-center justify-between text-sm sm:text-base ${choiceStyle}`}
                      >
                        <span className="flex items-center">
                          <span className="font-extrabold uppercase mr-3 rounded-lg border border-black/5 bg-[#f3f4f6] text-[#1e3a8a] px-2.5 py-1 text-xs shrink-0">
                            {letter}
                          </span>
                          <span className="font-semibold leading-relaxed">{opt}</span>
                        </span>

                        {hasUserAnswered && userSelected === opt && (
                          <span>
                            {isPerfectAns ? (
                              <CheckCircle className="w-5 h-5 text-emerald-600" />
                            ) : (
                              <XCircle className="w-5 h-5 text-rose-600" />
                            )}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* If Multiple Select Choice Options (Q9, Q10 with checkboxes) */}
              {currentQuestion.isMultipleChoice && (
                <div className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {currentQuestion.options.map((opt, oIdx) => {
                      const letter = ["a", "b", "c", "d"][oIdx];
                      const isChecked = selectedMultiOptions.includes(opt);
                      const hasUserAnswered = !!answeredStates[currentQuestion.id]?.isAnswered;
                      const correctList = currentQuestion.answer as string[];
                      const isActuallyCorrectOption = correctList.includes(opt);

                      let checkboxStyle = "border-slate-200 bg-white hover:bg-[#dbeafe] hover:border-[#1e3a8a] cursor-pointer text-[#1e3a8a] shadow-sm";
                      if (hasUserAnswered) {
                        if (isChecked) {
                          checkboxStyle = isActuallyCorrectOption
                            ? "bg-emerald-50 border-emerald-400 text-emerald-800 font-bold"
                            : "bg-rose-50 border-rose-400 text-rose-800 font-bold";
                        } else if (isActuallyCorrectOption) {
                          checkboxStyle = "bg-[#dbeafe] border-[#1e3a8a]/40 border-dashed text-[#1e3a8a] font-bold opacity-85";
                        } else {
                          checkboxStyle = "bg-[#f3f4f6] text-slate-300 border-slate-100 opacity-45 cursor-not-allowed";
                        }
                      } else if (isChecked) {
                        checkboxStyle = "bg-[#dbeafe] border-[#1e3a8a] text-[#1e3a8a] font-black";
                      }

                      return (
                        <div
                          key={opt}
                          onClick={() => handleToggleMultiOption(opt)}
                          className={`p-4 rounded-xl border-2 transition-all text-left flex items-center justify-between select-none ${checkboxStyle}`}
                        >
                          <span className="flex items-center gap-3">
                            <input
                              type="checkbox"
                              disabled={hasUserAnswered}
                              checked={isChecked}
                              onChange={() => {}} // event handled by div onClick
                              className="w-5 h-5 rounded hover:border-[#1e3a8a] border-2 cursor-pointer shrink-0 accent-[#1e3a8a]"
                            />
                            <span className="flex items-center">
                              <span className="font-extrabold uppercase mr-2 text-xs bg-[#f3f4f6] text-[#1e3a8a] border border-black/5 px-2 py-0.5 rounded">
                                {letter}
                              </span>
                              <span className="font-semibold text-sm sm:text-base">{opt}</span>
                            </span>
                          </span>

                          {hasUserAnswered && isChecked && (
                            <span>
                              {isActuallyCorrectOption ? (
                                <CheckCircle className="w-5 h-5 text-emerald-600" />
                              ) : (
                                <XCircle className="w-5 h-5 text-rose-600" />
                              )}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Submission triggers for multi choice checkboxes */}
                  {!answeredStates[currentQuestion.id]?.isAnswered && (
                    <button
                      id="btn-multi-choice-submit"
                      onClick={handleSubmitMultiAnswer}
                      className="w-full mt-4 py-3 bg-[#fde047] hover:bg-yellow-350 text-[#1e3a8a] font-black text-sm sm:text-base rounded-2xl flex items-center justify-center gap-2 cursor-pointer border border-[#fde047]"
                    >
                      Kirim Jawaban Multi-Select
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Answer feedback panel */}
            <AnimatePresence>
              {answeredStates[currentQuestion.id]?.isAnswered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-2xl border border-black/5 bg-[#fdf2f8] flex flex-col sm:flex-row items-center justify-between gap-4 mt-4"
                >
                  <p className="text-xs sm:text-sm font-semibold text-slate-700 text-left w-full">
                    {answeredStates[currentQuestion.id].isCorrect ? (
                      <span className="text-emerald-700 font-extrabold flex items-center gap-1.5">🎉 HEBAT! JAWABAN KAMU BENAR!</span>
                    ) : (
                      <span className="text-rose-700 font-extrabold flex items-center gap-1.5">😢 KURANG TEPAT! BENAR ADALAH:</span>
                    )}
                    <span className="block mt-1 font-bold text-[#1e3a8a] leading-normal text-xs sm:text-sm">
                      Indonesian: {currentQuestion.isMultipleChoice 
                        ? `Hal yang benar adalah: ${(currentQuestion.answer as string[]).join(", ")}` 
                        : `Jawaban benar: ${currentQuestion.answer}`}
                    </span>
                  </p>

                  <button
                    id="btn-next-question"
                    onClick={handleNext}
                    className="px-6 py-3.5 bg-[#1e3a8a] hover:bg-[#1e3a8a]/90 text-white font-black rounded-xl flex items-center gap-1 w-full sm:w-auto text-center justify-center shrink-0 shadow-sm cursor-pointer"
                  >
                    Lanjut <ArrowRight className="w-5 h-5 shrink-0" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* --- COMPLETED / STUDY RESET REPORT --- */}
        {quizFinished && (
          <motion.div
            key="quiz-report"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="bg-white rounded-[32px] p-8 border border-black/5 shadow-sm max-w-lg mx-auto text-center space-y-6"
          >
            <div className="space-y-2">
              <span className="text-5xl">🏆</span>
              <h2 className="text-3xl font-black text-[#1e3a8a] tracking-tight">Kuis Selesai Terkirim</h2>
              <p className="text-sm font-bold text-slate-500">
                Pekerjaan yang luar biasa, <span className="text-pink-600 underline font-extrabold">{studentName || inputName}</span>!
              </p>
            </div>

            {/* Dynamic visual results circle with theme aesthetics */}
            {(() => {
              const finalScore = Math.round((correctCount / quizQuestions.length) * 100);
              return (
                <div className="bg-[#fdf2f8] p-6 rounded-3xl border border-black/5 flex flex-col items-center justify-center space-y-4 shadow-inner">
                  <div className="relative flex items-center justify-center">
                    <svg className="w-32 h-32 transform -rotate-90">
                      <circle cx="64" cy="64" r="50" strokeWidth="10" stroke="rgba(0,0,0,0.05)" fill="transparent" />
                      <circle 
                        cx="64" 
                        cy="64" 
                        r="50" 
                        strokeWidth="10" 
                        stroke={finalScore >= 70 ? "#10b981" : "#ef4444"} 
                        fill="transparent" 
                        strokeDasharray="314.15"
                        strokeDashoffset={314.15 - (314.15 * finalScore) / 100}
                        strokeLinecap="round"
                        className="transition-all duration-1000"
                      />
                    </svg>
                    <span className="absolute text-3xl font-black text-[#1e3a8a]">{finalScore}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 w-full text-center">
                    <div className="bg-white p-3 rounded-2xl border border-black/5">
                      <span className="block text-xs font-bold text-slate-400">BENAR</span>
                      <span className="text-xl font-bold text-emerald-600">{correctCount} Soal</span>
                    </div>
                    <div className="bg-white p-3 rounded-2xl border border-black/5">
                      <span className="block text-xs font-bold text-slate-400">SALAH</span>
                      <span className="text-xl font-bold text-rose-600">{wrongCount} Soal</span>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Bottom controllers */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                id="btn-restart-quiz-report"
                onClick={handleRestartQuiz}
                className="flex-1 py-4 bg-[#f3f4f6] hover:bg-slate-200 text-[#1e3a8a] font-bold rounded-2xl flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <RefreshCw className="w-5 h-5" /> Ulangi Latihan
              </button>

              <button
                id="btn-view-certificate"
                onClick={handleGoToCertificate}
                className="flex-1 py-4 bg-[#fde047] hover:bg-yellow-350 text-[#1e3a8a] font-black rounded-2xl flex items-center justify-center gap-2 shadow-sm cursor-pointer border border-[#fde047] transition-all"
              >
                <Award className="w-5 h-5" /> Lihat Sertifikat & Grafik
              </button>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
