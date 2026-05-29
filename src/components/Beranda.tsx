import { motion } from "motion/react";
import { BookOpen, Award, CheckCircle, GraduationCap, Play, ShieldAlert, Sparkles } from "lucide-react";
import { StudentProgress } from "../types";
import { playClick } from "../utils/audio";

interface BerandaProps {
  progress: StudentProgress;
  onNavigate: (section: string) => void;
}

export default function Beranda({ progress, onNavigate }: BerandaProps) {
  const currentProgress = progress.progressPercentage;

  // Let's define the badge metadata
  const badgesList = [
    {
      id: "mulai",
      title: "Mulai Belajar",
      desc: "Membuka aplikasi pertama kali",
      icon: GraduationCap,
      color: "bg-blue-100 text-blue-600 border-blue-200",
      unlocked: true,
    },
    {
      id: "baca_materi",
      title: "Pustakawan Cilik",
      desc: "Giat membaca materi My School",
      icon: BookOpen,
      color: "bg-emerald-100 text-emerald-600 border-emerald-200",
      unlocked: progress.unlockedBadges.includes("baca_materi") || progress.visitedSections.includes("materi"),
    },
    {
      id: "kuis_master",
      title: "Master Kuis",
      desc: "Menyelesaikan seluruh kuis 45 soal",
      icon: Award,
      color: "bg-amber-100 text-amber-600 border-amber-200",
      unlocked: progress.unlockedBadges.includes("kuis_master") || progress.attemptsHistory.length > 0,
    },
    {
      id: "perfect_score",
      title: "Bintang Sekolah",
      desc: "Meraih nilai sempurna 100",
      icon: Sparkles,
      color: "bg-purple-100 text-purple-600 border-purple-200",
      unlocked: progress.attemptsHistory.some((att) => att.score === 100),
    },
  ];

  const handleStart = () => {
    playClick();
    onNavigate("materi");
  };

  return (
    <div className="space-y-8 px-2 max-w-5xl mx-auto">
      {/* 1. HERO SECTION (Vibrant Palette Theme: Soft Pink Background & Navy Text) */}
      <motion.div
        id="hero-section"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden bg-[#fdf2f8] text-[#1e3a8a] rounded-[32px] shadow-sm p-8 md:p-12 border border-black/5"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-pink-100/40 rounded-full blur-2xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-200/50 rounded-full blur-xl -ml-20 -mb-20"></div>
 
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Hero Left Content */}
          <div className="space-y-6 text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#fde047] text-[#1e3a8a] font-bold text-xs sm:text-sm rounded-full tracking-wide">
              <Sparkles className="w-4 h-4 animate-spin text-[#1e3a8a]" /> Kelas III Sekolah Dasar
            </span>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight text-[#1e3a8a]">
              Let's Learn English:<br />
              <span className="text-[#1e3a8a] underline decoration-[#fde047] decoration-wavy">My School!</span>
            </h1>
            <p className="text-[#4b5563] text-sm sm:text-base leading-relaxed font-normal">
              Halo adik-adik kelas 3 yang hebat! Mari bersama-sama menjelajahi dan mengenal lingkungan sekolah kita tercinta dalam Bahasa Inggris lewat petualangan interaktif yang sangat seru ini. Ready? Let's go!
            </p>
 
            <div className="pt-2">
              <button
                id="btn-mulai-belajar-hero"
                onClick={handleStart}
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#fde047] text-[#1e3a8a] rounded-2xl font-black text-lg hover:bg-yellow-300 hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-md shadow-yellow-400/20 group cursor-pointer"
              >
                <Play className="w-5 h-5 fill-current text-[#1e3a8a] group-hover:scale-110 transition-transform" />
                Mulai Belajar Sekarang!
              </button>
            </div>
          </div>
 
          {/* Hero Right Visual: Elegant SVG Cartoon School Scene */}
          <div className="flex justify-center items-center">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="w-full max-w-[280px] bg-white/40 backdrop-blur-md rounded-2xl p-4 border border-[#dbeafe] shadow-md"
            >
              <svg
                id="school-svg-illustration"
                viewBox="0 0 200 150"
                className="w-full h-auto drop-shadow-md text-[#1e3a8a] fill-current"
              >
                {/* Sky */}
                <rect x="0" y="0" width="200" height="150" rx="12" fill="none" />
                
                {/* Sun */}
                <circle cx="160" cy="30" r="10" fill="#fde047" />
                
                {/* Ground */}
                <path d="M0,120 Q50,110 100,120 T200,115 L200,150 L0,150 Z" fill="#cbd5e1" opacity="0.3" />
                
                {/* Trees */}
                <circle cx="25" cy="110" r="15" fill="#a7f3d0" opacity="0.8" />
                <rect x="23" y="110" width="4" height="15" fill="#78350f" />
                <circle cx="175" cy="110" r="12" fill="#86efac" opacity="0.8" />
                <rect x="173" y="112" width="4" height="13" fill="#78350f" />
 
                {/* Main School Building */}
                <rect x="50" y="55" width="100" height="65" rx="4" fill="#38bdf8" />
                <rect x="45" y="110" width="110" height="10" rx="2" fill="#0284c7" />
                
                {/* Roof */}
                <polygon points="45,55 100,25 155,55" fill="#ef4444" />
                <circle cx="100" cy="42" r="5" fill="#fde047" />
 
                {/* Doors & Windows */}
                <rect x="92" y="85" width="16" height="25" rx="1" fill="#fde047" />
                <line x1="100" y1="85" x2="100" y2="110" stroke="#a16207" strokeWidth="0.8" />
                <circle cx="95" cy="98" r="1" fill="#a16207" />
                <circle cx="105" cy="98" r="1" fill="#a16207" />
 
                <rect x="62" y="75" width="18" height="15" rx="2" fill="#f8fafc" />
                <line x1="71" y1="75" x2="71" y2="90" stroke="#94a3b8" strokeWidth="0.8" />
                <line x1="62" y1="82.5" x2="80" y2="82.5" stroke="#94a3b8" strokeWidth="0.8" />
 
                <rect x="120" y="75" width="18" height="15" rx="2" fill="#f8fafc" />
                <line x1="129" y1="75" x2="129" y2="90" stroke="#94a3b8" strokeWidth="0.8" />
                <line x1="120" y1="82.5" x2="138" y2="82.5" stroke="#94a3b8" strokeWidth="0.8" />
 
                <text x="100" y="68" dominantBaseline="middle" textAnchor="middle" fill="#1e3a8a" fontSize="8" fontWeight="bold">
                  SCHOOL
                </text>
              </svg>
              <div className="mt-2 text-center text-xs font-semibold text-[#1e3a8a] tracking-wide">
                MY GORGEOUS SCHOOL
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
 
      {/* 2. DASHBOARD KEMAJUAN (STUDENT DASHBOARD & PROGRESS BAR) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Progress Card */}
        <div id="progress-card" className="bg-white rounded-3xl p-6 border border-black/5 shadow-sm md:col-span-2 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-xl font-bold text-[#1e3a8a] flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[#1e3a8a]" /> Kemajuan Belajarmu
              </h2>
              <span className="text-2xl font-black text-[#1e3a8a] bg-[#dbeafe] px-3 py-1 rounded-full">
                {currentProgress}%
              </span>
            </div>
            
            {/* Real Progress Bar - Vibrant blue/sky gradient fill in a custom container */}
            <div className="w-full bg-[#f3f4f6] rounded-full h-[15px] overflow-hidden border border-black/5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${currentProgress}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="bg-gradient-to-r from-[#3b82f6] to-[#60a5fa] h-full rounded-full"
              />
            </div>
            <p className="text-xs text-[#4b5563] mt-2">
              Lengkapi materi pembelajaran, contoh soal, dan kerjakan kuis untuk mendapatkan skor 100%!
            </p>
          </div>
 
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-center">
            <div>
              <div className="text-lg font-black text-[#1e3a8a]">
                {progress.visitedSections.includes("materi") ? "1/1" : "0/1"}
              </div>
              <div className="text-[10px] sm:text-xs text-[#4b5563] uppercase tracking-wider font-semibold">Materi</div>
            </div>
            <div>
              <div className="text-lg font-black text-[#1e3a8a]">
                {progress.visitedSections.includes("contoh") ? "1/1" : "0/1"}
              </div>
              <div className="text-[10px] sm:text-xs text-[#4b5563] uppercase tracking-wider font-semibold">Contoh Soal</div>
            </div>
            <div>
              <div className="text-lg font-black text-[#1e3a8a]">
                {progress.attemptsHistory.length > 0 ? "Selesai" : "Belum"}
              </div>
              <div className="text-[10px] sm:text-xs text-[#4b5563] uppercase tracking-wider font-semibold">Kuis</div>
            </div>
          </div>
        </div>
 
        {/* User Info Card */}
        <div id="student-info-card" className="bg-[#1e3a8a] text-white rounded-3xl p-6 border border-transparent shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-semibold text-[#dbeafe] uppercase tracking-widest mb-1">Identitas Siswa</h3>
            <div className="space-y-4 mt-3">
              <div>
                <span className="text-xs text-[#dbeafe] font-medium">NAMA:</span>
                <p className="text-lg font-bold text-white truncate">
                  {progress.studentName || "Siswa Cerdas (Default)"}
                </p>
              </div>
              <div>
                <span className="text-xs text-[#dbeafe] font-medium">KELAS:</span>
                <p className="text-base font-semibold text-[#fde047]">
                  Kelas {progress.studentClass || "III SD"}
                </p>
              </div>
            </div>
          </div>
 
          <div className="pt-4 border-t border-blue-800/40 flex justify-between items-center text-xs text-[#dbeafe]">
            <span>Percobaan Kuis:</span>
            <span className="font-extrabold text-[#1e3a8a] text-sm bg-[#fde047] px-2.5 py-0.5 rounded-full">
              {progress.attemptsHistory.length}x
            </span>
          </div>
        </div>
      </div>
 
      {/* 3. BADGE PENCAPAIAN SEDERHANA */}
      <div id="badges-container" className="space-y-4">
        <h3 className="text-xl font-bold text-[#1e3a8a] text-left">🏆 Lencana Pencapaian</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {badgesList.map((badge, idx) => {
            const IconComponent = badge.icon;
            return (
              <motion.div
                key={badge.id}
                whileHover={{ scale: badge.unlocked ? 1.03 : 1 }}
                className={`relative overflow-hidden p-5 rounded-2xl border flex items-center gap-4 transition-all duration-300 ${
                  badge.unlocked
                    ? `border-[#dbeafe] bg-white shadow-sm text-[#1e3a8a]`
                    : "bg-[#f3f4f6] text-slate-400 border-slate-200 opacity-60"
                }`}
              >
                <div
                  className={`p-3 rounded-xl ${
                    badge.unlocked ? "bg-[#fde047] text-[#1e3a8a] border border-[#fde047]" : "bg-slate-100"
                  }`}
                >
                  <IconComponent className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm tracking-tight text-[#1e3a8a]">
                    {badge.title}
                  </h4>
                  <p className="text-xs text-[#4b5563] leading-tight mt-0.5">
                    {badge.desc}
                  </p>
                </div>
                {!badge.unlocked && (
                  <div className="absolute top-1.5 right-1.5 p-0.5 text-[9px] font-bold text-slate-500 uppercase tracking-widest bg-slate-200 rounded px-1.5">
                    Locked
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
