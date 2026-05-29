import { motion } from "motion/react";
import { Award, ShieldCheck, Heart, Calendar, ArrowRight, TrendingUp, Sparkles, RefreshCw, Star } from "lucide-react";
import { QuizAttempt, StudentProgress } from "../types";
import { playClick } from "../utils/audio";

interface HasilSkorProps {
  progress: StudentProgress;
  onNavigate: (section: string) => void;
  onResetProgress: () => void;
}

export default function HasilSkor({ progress, onNavigate, onResetProgress }: HasilSkorProps) {
  const attempts = progress.attemptsHistory;
  const bestAttempt = attempts.reduce<QuizAttempt | null>(
    (best, cur) => (!best || cur.score > best.score ? cur : best),
    null
  );

  const handleRetakeQuiz = () => {
    playClick();
    onNavigate("kuis");
  };

  // --- SVG CHRONOLOGY LINE CHART BUILDER ---
  // Calculates coords to fit in a responsive canvas size 500x200
  const renderSVGChart = () => {
    if (attempts.length === 0) return null;

    const width = 500;
    const height = 180;
    const padding = 35;

    const maxAttempts = attempts.length;
    // Map scores to chart space
    const points = attempts.map((att, idx) => {
      // X distributed equally, Y relative to score (0 is top in SVG, so subtract from height)
      const x = padding + (idx / Math.max(1, maxAttempts - 1)) * (width - padding * 2);
      const y = height - padding - (att.score / 100) * (height - padding * 2);
      return { x, y, score: att.score, date: att.date.split(",")[0], idx: idx + 1 };
    });

    // Create polyline path string
    const linePath = points.map((p) => `${p.x},${p.y}`).join(" ");

    return (
      <div className="relative overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full min-w-[400px] h-auto text-[#1e3a8a] font-bold overflow-visible">
          {/* Gradients */}
          <defs>
            <linearGradient id="chart-glow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="rgba(30,58,138,0.08)" strokeDasharray="3 3" />
          <line x1={padding} y1={(height - padding * 2) / 2 + padding} x2={width - padding} y2={(height - padding * 2) / 2 + padding} stroke="rgba(30,58,138,0.08)" strokeDasharray="3 3" />
          <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#dbeafe" strokeWidth="1.5" />

          {/* Vertical axis anchors */}
          <text x={padding - 8} y={padding + 4} textAnchor="end" className="text-[9px] fill-[#1e3a8a]/40 font-extrabold">100</text>
          <text x={padding - 8} y={(height - padding * 2) / 2 + padding + 4} textAnchor="end" className="text-[9px] fill-[#1e3a8a]/40 font-extrabold">50</text>
          <text x={padding - 8} y={height - padding + 4} textAnchor="end" className="text-[9px] fill-[#1e3a8a]/40 font-extrabold">0</text>

          {/* Fill glow path under line */}
          {points.length > 1 && (
            <path
              d={`M ${points[0].x} ${height - padding} L ${linePath} L ${points[points.length - 1].x} ${height - padding} Z`}
              fill="url(#chart-glow)"
            />
          )}

          {/* Real connecting line */}
          {points.length > 1 ? (
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              d={`M ${linePath}`}
              fill="none"
              stroke="#1e3a8a"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          ) : (
            // If only 1 point, draw a placeholder dashed guide
            <line x1={padding} y1={points[0].y} x2={width - padding} y2={points[0].y} stroke="#cbd5e1" strokeDasharray="4 4" strokeWidth="1" />
          )}

          {/* Anchor Points */}
          {points.map((p) => (
            <g key={p.idx} className="group">
              <circle
                cx={p.x}
                cy={p.y}
                r="6"
                className="fill-white stroke-[#1e3a8a] transition-all cursor-pointer hover:r-8"
                strokeWidth="3.5"
                id={`chart-node-${p.idx}`}
              />
              <text
                x={p.x}
                y={p.y - 10}
                textAnchor="middle"
                className="text-[10px] font-black fill-[#1e3a8a] font-mono bg-white px-1 shadow"
              >
                {p.score}
              </text>
              <text
                x={p.x}
                y={height - padding + 15}
                textAnchor="middle"
                className="text-[9px] font-mono fill-slate-400 font-semibold"
              >
                Ke-{p.idx}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-2 space-y-8 text-left">
      
      {/* 1. DIGITAL CERTIFICATE FRAME (Visually spectacular print-ready layout) */}
      <div id="certificate-wrapper" className="space-y-4">
        <h3 className="text-xl font-black text-[#1e3a8a] flex items-center gap-2">📜 Sertifikat Kelulusan Siswa</h3>
        
        {bestAttempt ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="certificate-container relative bg-white border-[12px] border-amber-800 rounded-[36pt] p-8 md:p-12 shadow-md text-center space-y-6 overflow-hidden max-w-2xl mx-auto"
            style={{
              backgroundImage: "radial-gradient(circle, #fbf7f0 0%, #f7f0e3 100%)",
            }}
          >
            {/* Security subtle watermarks */}
            <div className="absolute inset-0 border-4 border-amber-600/30 m-2 pointer-events-none rounded-[28pt]"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-full blur-xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-44 h-44 bg-amber-200/10 rounded-full blur-2xl pointer-events-none"></div>

            {/* Certificate Header Emblem */}
            <div className="space-y-2 flex flex-col items-center">
              <ShieldCheck className="w-14 h-14 text-amber-700" />
              <h4 className="text-xs font-mono font-extrabold text-amber-800 tracking-[0.25em] uppercase">
                CERTIFICATE OF ACHIEVEMENT
              </h4>
              <div className="w-40 h-1 bg-gradient-to-r from-transparent via-amber-700 to-transparent"></div>
            </div>

            {/* Certificate Body Texts */}
            <div className="space-y-4">
              <p className="text-xs md:text-sm font-serif italic text-slate-650 leading-relaxed font-semibold">
                Sertifikat ini secara resmi diberikan kepada:
              </p>
              
              {/* Dynamic name */}
              <h2 className="text-3xl md:text-4xl font-extrabold text-amber-900 tracking-tight leading-none drop-shadow-sm uppercase font-serif">
                {progress.studentName || "SISWA CERDAS"}
              </h2>

              <p className="text-xs md:text-sm font-serif italic text-slate-650 leading-relaxed max-w-md mx-auto font-semibold">
                Siswa kelas <span className="font-extrabold text-slate-800 font-mono">III SD (Kelas {progress.studentClass || "Tiga"})</span> yang telah menyelesaikan seluruh modul pembelajaran interaktif sumatif Bahasa Inggris bertajuk <span className="font-extrabold text-[#1e3a8a] font-mono">“MY SCHOOL (SEKOLAHKU)”</span>.
              </p>
            </div>

            {/* Score Showcase badge in Certificate */}
            <div className="p-4 bg-yellow-400/20 border-2 border-yellow-500/40 rounded-2xl max-w-xs mx-auto text-center space-y-1 shadow-sm">
              <span className="text-[10px] font-mono font-bold text-yellow-800 tracking-widest block uppercase">NILAI YANG DIRAIH (BEST SCORE)</span>
              <span className="text-4xl font-black text-amber-900 block font-mono">{bestAttempt.score} / 100</span>
              <span className="text-[10px] font-mono font-semibold text-slate-500">Mengerjakan {bestAttempt.correctCount} dari {bestAttempt.totalQuestions} Soal dengan Benar!</span>
            </div>

            {/* Signature row */}
            <div className="grid grid-cols-2 gap-8 pt-6 border-t border-amber-600/25 text-slate-700">
              <div className="text-center text-xs space-y-1">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">DISETUJUI OLEH:</span>
                <p className="font-serif italic font-bold text-slate-800 text-sm">Bunda Ana</p>
                <div className="w-24 h-0.5 bg-slate-350 mx-auto"></div>
                <span className="text-[10px] text-slate-500">Pengembang Utama</span>
              </div>

              <div className="text-center text-xs space-y-1">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">MITRA BELAJAR:</span>
                <p className="font-serif italic font-bold text-slate-800 text-sm">GURU Di Rumah</p>
                <div className="w-24 h-0.5 bg-slate-350 mx-auto"></div>
                <span className="text-[10px] text-slate-500">Guru Pembimbing</span>
              </div>
            </div>

            {/* Ribbon seal ornament in the corner */}
            <div className="absolute right-6 top-6 w-16 h-16 pointer-events-none opacity-40">
              <Star className="w-full h-full text-amber-500 rotate-12" />
            </div>

            <div className="text-[9px] font-mono text-amber-800 font-semibold uppercase tracking-wider flex items-center justify-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> Tanggal Cetak: {bestAttempt.date}
            </div>
          </motion.div>
        ) : (
          <div className="bg-[#fdf2f8] border border-pink-200/50 rounded-3xl p-12 text-center space-y-4 max-w-2xl mx-auto shadow-sm">
            <div className="w-16 h-16 bg-white text-[#1e3a8a] rounded-full flex items-center justify-center mx-auto border border-black/5 shadow-sm">
              <Award className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h4 className="text-lg font-black text-[#1e3a8a]">Sertifikat Belum Terbuka</h4>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Silakan selesaikan Ujian Kuis 45 soal Bahasa Inggris terlebih dahulu di menu <b>Kuis</b> untuk mencetak sertifikat digital pribadimu beserta nilai yang kamu raih!
              </p>
            </div>
            <button
              onClick={handleRetakeQuiz}
              className="px-6 py-3 bg-[#fde047] hover:bg-yellow-350 text-[#1e3a8a] font-black text-xs rounded-xl shadow-sm cursor-pointer inline-flex items-center gap-2 border border-[#fde047]"
            >
              Uji Kemampuan di Kuis <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* 2. PROGRESSION SCORE LINE GRAPH */}
      <div className="bg-white rounded-[32px] p-6 border border-black/5 shadow-sm space-y-6">
        <div>
          <h4 className="text-xl font-black text-[#1e3a8a] flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#1e3a8a]" /> Grafik Perkembangan Belajarmu
          </h4>
          <p className="text-xs text-slate-500 mt-1">
            Menunjukkan grafik fluktuasi nilai dari seluruh ujian kuis yang telah kamu kerjakan sebelumnya.
          </p>
        </div>

        {attempts.length > 0 ? (
          <div className="space-y-4 bg-[#fdf2f8]/60 rounded-2xl p-4 border border-black/5">
            {renderSVGChart()}

            <div className="text-xs text-slate-650 flex flex-col sm:flex-row justify-between items-center bg-white p-3 rounded-xl border border-black/5 gap-3.5">
              <p className="flex items-center gap-1.5 font-bold leading-none text-[#1e3a8a]">
                <Sparkles className="w-4 h-4 text-pink-650 shrink-0" />
                <span>Total Ujian Diselesaikan: <b>{attempts.length} kali pengerjaan</b></span>
              </p>
              
              <button
                id="btn-retake-quiz-graph"
                onClick={handleRetakeQuiz}
                className="px-4 py-2 bg-[#fde047] hover:bg-yellow-350 text-[#1e3a8a] text-[10px] font-black rounded-lg flex items-center gap-1 cursor-pointer border border-[#fde047]"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Kerjakan Kuis Lagi
              </button>
            </div>
          </div>
        ) : (
          <p className="text-xs text-slate-500 italic text-center p-6 border rounded-2xl bg-slate-50 border-dashed">
            Belum ada grafik perkembangan. Kerjakan kuis lebih dari sekali untuk memetakan sejarah peningkatan nilaimu!
          </p>
        )}
      </div>

      {/* 3. RESET PROGRESS UTILITY */}
      <div className="bg-white rounded-3xl p-6 border border-black/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs shadow-sm">
        <div>
          <span className="font-extrabold text-[#1e3a8a] block text-sm">🔄 Format Ulang Kemajuan Belajar</span>
          <p className="text-slate-500 mt-0.5 leading-snug">
            Tindakan ini menghapus nama siswa, kelas, sejarah nilai kuis, lencana lencana penghargaan dari memori lokal (localStorage).
          </p>
        </div>

        <button
          onClick={() => {
            if (confirm("Apakah anda yakin ingin menghapus nama dan sejarah nilai Anda dari aplikasi?")) {
              playClick();
              onResetProgress();
            }
          }}
          className="px-4 py-2.5 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl font-bold text-rose-700 shrink-0 cursor-pointer"
        >
          Format Ulang Kemajuan
        </button>
      </div>

    </div>
  );
}
