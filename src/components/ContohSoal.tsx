import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Lightbulb, Check, X, Volume2, HelpCircle, GraduationCap } from "lucide-react";
import { playClick, playCorrect, playWrong, playVoice } from "../utils/audio";

interface ContohSoalProps {
  onProgressUpdate: (section: string) => void;
}

export default function ContohSoal({ onProgressUpdate }: ContohSoalProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [showExplanation, setShowExplanation] = useState<Record<number, boolean>>({});

  useState(() => {
    onProgressUpdate("contoh");
  });

  const examples = [
    {
      id: 1,
      question: "Where do students buy delicious foods and drinks during recess?",
      options: [
        { label: "a", text: "In the computer room" },
        { label: "b", text: "In the canteen" },
        { label: "c", text: "In the Principal's office" },
        { label: "d", text: "In the toilet" }
      ],
      correctAnswer: "b",
      explanation: "Noodles, meatballs, chips, and orange juices are bought in the chemical-free school Canteen (Kantin), which is the place to buy foods and drinks.",
      voiceText: "Where do students buy foods? In the canteen."
    },
    {
      id: 2,
      question: "Who works diligently to help students borrow story books in the school library?",
      options: [
        { label: "a", text: "The Teacher" },
        { label: "b", text: "The Principal" },
        { label: "c", text: "The Librarian" },
        { label: "d", text: "The Seller" }
      ],
      correctAnswer: "c",
      explanation: "Librarian (Pustakawan) adalah orang yang bertugas menata buku dan membantu adik-adik meminjam buku di Perpustakaan (Library).",
      voiceText: "Who works in the library? The librarian."
    },
    {
      id: 3,
      question: "Translate into Indonesian: 'The canteen is behind the laboratory.'",
      options: [
        { label: "a", text: "Kantin ada di sebelah laboratorium." },
        { label: "b", text: "Kantin ada di depan laboratorium." },
        { label: "c", text: "Kantin ada di belakang laboratorium." },
        { label: "d", text: "Kantin ada di antara laboratorium." }
      ],
      correctAnswer: "c",
      explanation: "'Behind' berarti di belakang. Jadi kalimat tersebut diterjemahkan menjadi: Kantin ada di belakang laboratorium.",
      voiceText: "The canteen is behind the laboratory."
    },
    {
      id: 4,
      question: "Where do students have English lessons and study with the Teacher?",
      options: [
        { label: "a", text: "In the classroom" },
        { label: "b", text: "In the laboratory" },
        { label: "c", text: "In the computer room" },
        { label: "d", text: "In the library" }
      ],
      correctAnswer: "a",
      explanation: "Classroom (Ruang Kelas) adalah tempat utama siswa (Student) berkumpul belajar dibimbing oleh Guru (Teacher).",
      voiceText: "Where do students study? In the classroom."
    }
  ];

  const handleSelectOption = (num: number, choice: string) => {
    if (selectedAnswers[num]) return; // Answer locked

    setSelectedAnswers((prev) => ({ ...prev, [num]: choice }));
    setShowExplanation((prev) => ({ ...prev, [num]: true }));

    const correct = examples[num - 1].correctAnswer === choice;
    if (correct) {
      playCorrect();
    } else {
      playWrong();
    }
  };

  const handleSpeak = (text: string) => {
    playClick();
    playVoice(text);
  };

  return (
    <div className="max-w-4xl mx-auto px-2 space-y-6 text-left">
      {/* Introduction banner */}
      <div className="p-6 bg-[#1e3a8a] text-white rounded-3xl border border-transparent shadow-md flex items-center justify-between">
        <div className="space-y-1">
          <span className="text-xs bg-[#fde047] text-[#1e3a8a] font-black px-3 py-1 rounded-full uppercase tracking-wider">
            💡 Latihan Mandiri
          </span>
          <h2 className="text-2xl font-black mt-1.5 tracking-tight text-white">4 Contoh Soal Pembahasan</h2>
          <p className="text-[#dbeafe] text-xs sm:text-sm">
            Cobalah latihan di bawah ini untuk memahami pola soal kuis sekolah sebelum mengikuti tes kuis 45 soal sesungguhnya!
          </p>
        </div>
      </div>

      {/* Grid of Examples */}
      <div className="space-y-6">
        {examples.map((ex, idx) => {
          const userAns = selectedAnswers[ex.id];
          const isCorrect = userAns === ex.correctAnswer;
          const showExp = showExplanation[ex.id];

          return (
            <motion.div
              key={ex.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              className="bg-white rounded-[32px] p-6 border border-black/5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-[#dbeafe] text-[#1e3a8a] flex items-center justify-center font-extrabold text-sm shrink-0 border border-[#1e3a8a]/10">
                    {ex.id}
                  </span>
                  <h3 className="font-extrabold text-base text-[#1e3a8a] leading-tight">
                    Contoh Soal {ex.id}
                  </h3>
                </div>

                <button
                  id={`btn-speak-example-${ex.id}`}
                  onClick={() => handleSpeak(ex.voiceText)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#fde047] hover:bg-yellow-350 text-[#1e3a8a] font-black text-xs rounded-xl border border-[#fde047] shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" /> Ucapkan Soal
                </button>
              </div>

              {/* Question text */}
              <p className="text-base font-black text-[#1e3a8a] leading-relaxed mb-4">
                Question: {ex.question}
              </p>

              {/* Options Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                {ex.options.map((opt) => {
                  const isThisSelected = userAns === opt.label;
                  const isThisCorrect = opt.label === ex.correctAnswer;

                  let optStyle = "border-slate-200 bg-white text-[#1e3a8a] hover:bg-[#dbeafe] hover:border-[#1e3a8a] shadow-sm";
                  if (userAns) {
                    if (isThisSelected) {
                      optStyle = isCorrect
                        ? "bg-emerald-50 border-emerald-400 text-emerald-800 font-bold shadow-sm"
                        : "bg-rose-50 border-rose-400 text-rose-800 font-bold shadow-sm";
                    } else if (isThisCorrect) {
                      optStyle = "bg-[#dbeafe] border-[#1e3a8a] text-[#1e3a8a] font-bold opacity-80 animate-pulse shadow-sm";
                    } else {
                      optStyle = "bg-[#f3f4f6] border-slate-105 text-slate-300 opacity-40 cursor-not-allowed";
                    }
                  }

                  return (
                    <button
                      key={opt.label}
                      disabled={!!userAns}
                      onClick={() => handleSelectOption(ex.id, opt.label)}
                      className={`p-4 rounded-xl border-2 transition-all text-left flex items-center justify-between text-sm cursor-pointer ${optStyle}`}
                    >
                      <span>
                        <span className="font-extrabold uppercase mr-2.5 inline-block w-6 text-center text-[#1e3a8a] bg-[#f3f4f6] py-0.5 rounded border border-black/5">
                          {opt.label}.
                        </span>
                        {opt.text}
                      </span>

                      {userAns && isThisSelected && (
                        <span>
                          {isCorrect ? (
                            <Check className="w-5 h-5 text-emerald-600" />
                          ) : (
                            <X className="w-5 h-5 text-rose-600" />
                          )}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation Dropdown (using Framer Motion) */}
              <AnimatePresence>
                {showExp && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="bg-[#fdf2f8] border-l-4 border-pink-500 p-4 rounded-r-2xl text-xs sm:text-sm text-[#1e3a8a] mt-2 flex gap-3 border border-l-4 border-black/5 shadow-sm">
                      <Lightbulb className="w-6 h-6 text-pink-600 shrink-0" />
                      <div>
                        <span className="font-black text-[#1e3a8a]">Pembahasan Soal {ex.id}:</span>
                        <p className="mt-1 leading-relaxed text-slate-600 font-medium">
                          Jawaban yang benar adalah <span className="uppercase font-bold text-pink-700">({ex.correctAnswer})</span>. <br />
                          {ex.explanation}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
