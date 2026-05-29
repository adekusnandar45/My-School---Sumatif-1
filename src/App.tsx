import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Home, 
  BookOpen, 
  HelpCircle, 
  GraduationCap, 
  Award, 
  Users, 
  Maximize, 
  Minimize, 
  VolumeX, 
  Volume2, 
  Music, 
  Menu, 
  X,
  Sparkles,
  AwardIcon
} from "lucide-react";
import { StudentProgress, QuizAttempt } from "./types";
import { playClick, startBGM, stopBGM, setMute, isMuted } from "./utils/audio";

import Beranda from "./components/Beranda";
import Materi from "./components/Materi";
import ContohSoal from "./components/ContohSoal";
import Kuis from "./components/Kuis";
import HasilSkor from "./components/HasilSkor";
import Pengembang from "./components/Pengembang";

export default function App() {
  // Page routing
  const [activeTab, setActiveTab] = useState<string>("beranda");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Audio and Fullscreen States
  const [isBgPlaying, setIsBgPlaying] = useState<boolean>(false);
  const [isAudioMuted, setIsAudioMuted] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Student progress state
  const [progress, setProgress] = useState<StudentProgress>({
    progressPercentage: 10, // Starts at 10% by default for opening the app!
    unlockedBadges: ["mulai"],
    attemptsHistory: [],
    studentName: "",
    studentClass: "",
    visitedSections: ["beranda"]
  });

  // Load progress from LocalStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("my_school_progress");
    if (saved) {
      try {
        setProgress(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load student progress from localStorage:", e);
      }
    }
  }, []);

  // Save progress and update percentage helper
  const saveProgressData = (newData: StudentProgress) => {
    // Calculatate progress percentage dynamically:
    // visited materi: 30%
    // visited contoh: 20%
    // completed quiz: 40%
    // default/start: 10%
    let percentage = 10;
    if (newData.visitedSections.includes("materi")) percentage += 30;
    if (newData.visitedSections.includes("contoh")) percentage += 20;
    if (newData.attemptsHistory.length > 0) percentage += 40;

    const updated = {
      ...newData,
      progressPercentage: Math.min(100, percentage)
    };

    setProgress(updated);
    localStorage.setItem("my_school_progress", JSON.stringify(updated));
  };

  const handleUpdateIdentity = (name: string, cls: string) => {
    const updated = {
      ...progress,
      studentName: name,
      studentClass: cls
    };
    saveProgressData(updated);
  };

  const handleVisitSection = (section: string) => {
    if (progress.visitedSections.includes(section)) return;
    const updated = {
      ...progress,
      visitedSections: [...progress.visitedSections, section]
    };
    saveProgressData(updated);
  };

  const handleQuizComplete = (attempt: QuizAttempt) => {
    const newHistory = [attempt, ...progress.attemptsHistory];
    const newBadges = [...progress.unlockedBadges];

    if (!newBadges.includes("kuis_master")) {
      newBadges.push("kuis_master");
    }
    if (attempt.score === 100 && !newBadges.includes("perfect_score")) {
      newBadges.push("perfect_score");
    }

    const updated = {
      ...progress,
      attemptsHistory: newHistory,
      unlockedBadges: newBadges
    };
    saveProgressData(updated);
  };

  const handleResetAllProgress = () => {
    const resetData: StudentProgress = {
      progressPercentage: 10,
      unlockedBadges: ["mulai"],
      attemptsHistory: [],
      studentName: "",
      studentClass: "",
      visitedSections: ["beranda"]
    };
    setProgress(resetData);
    localStorage.removeItem("my_school_progress");
    setActiveTab("beranda");
  };

  // FULLSCREEN HANDLER
  const toggleFullscreen = () => {
    playClick();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
        .then(() => setIsFullscreen(true))
        .catch((err) => console.error("Error entering fullscreen:", err));
    } else {
      document.exitFullscreen()
        .then(() => setIsFullscreen(false))
        .catch((err) => console.error("Error exiting fullscreen:", err));
    }
  };

  // Listen for escape keys or other fullscreen state change indicators
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  // AUDIO BGM HANDLER
  const toggleBgmPlay = () => {
    playClick();
    if (isBgPlaying) {
      stopBGM();
      setIsBgPlaying(false);
    } else {
      startBGM();
      setIsBgPlaying(true);
    }
  };

  const toggleSoundMute = () => {
    const nextMuteState = !isAudioMuted;
    setMute(nextMuteState);
    setIsAudioMuted(nextMuteState);
    playClick();
  };

  const handleMenuNavigation = (tabName: string) => {
    playClick();
    setActiveTab(tabName);
    setMobileMenuOpen(false);
    handleVisitSection(tabName);
  };

  // Menu items metadata structure
  const menuItems = [
    { id: "beranda", label: "Beranda", icon: Home },
    { id: "materi", label: "Materi", icon: BookOpen },
    { id: "contoh", label: "Contoh Soal", icon: HelpCircle },
    { id: "kuis", label: "Kuis", icon: GraduationCap },
    { id: "sertifikat", label: "Sertifikat & Grafik", icon: Award },
    { id: "pengembang", label: "Pengembang", icon: Users }
  ];

  return (
    <div className="min-h-screen bg-[#f3f4f6] text-[#1e3a8a] flex flex-col font-sans transition-colors duration-300">
      
      {/* STICKY TOP HEADER NAVIGATION */}
      <header className="sticky top-0 z-30 bg-[#1e3a8a] text-white shadow-md backdrop-blur-md px-6 py-3 h-[70px]">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-full">
          {/* Brand Logo & Identity */}
          <div 
            onClick={() => handleMenuNavigation("beranda")}
            className="flex items-center gap-2 cursor-pointer select-none group"
          >
            <span className="text-3xl group-hover:scale-110 transition-transform">🏫</span>
            <div>
              <h1 className="text-sm sm:text-base font-black tracking-tight leading-none uppercase">
                My School <span className="text-[#fde047]">3rd Grade</span>
              </h1>
              <span className="text-[10px] sm:text-xs text-[#fde047] font-extrabold leading-none block mt-0.5">
                Sumatif 1 Bahasa Inggris Kelas III
              </span>
            </div>
          </div>

          {/* Horisontal Menu Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1.5">
            {menuItems.map((item) => {
              const ItemIcon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => handleMenuNavigation(item.id)}
                  className={`px-4 py-2 rounded-full text-xs xl:text-sm font-semibold transition-all flex items-center gap-1.5 cursor-pointer relative ${
                    isActive 
                      ? "bg-[#fde047] text-[#1e3a8a]" 
                      : "text-white hover:bg-[#fde047] hover:text-[#1e3a8a]"
                  }`}
                >
                  <ItemIcon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* AUDIO + FULLSCREEN CONTROL BOX BAR */}
          <div className="flex items-center gap-2.5">
            {/* Soft Ambient BGM Player Button */}
            <button
              id="btn-bgm-play-pause"
              onClick={toggleBgmPlay}
              title="Putar Musik Latar"
              className={`p-2 rounded-full border transition-all flex items-center justify-center cursor-pointer ${
                isBgPlaying
                  ? "bg-emerald-600 border-emerald-500 text-white animate-pulse"
                  : "bg-[#fde047] text-[#1e3a8a] border-transparent hover:bg-yellow-300"
              }`}
            >
              <Music className={`w-4 h-4 ${isBgPlaying ? "animate-spin" : ""}`} />
            </button>

            {/* General Sound Mute/Unmute */}
            <button
              id="btn-sound-mute-unmute"
              onClick={toggleSoundMute}
              title={isAudioMuted ? "Aktifkan Efek Suara" : "Senyapkan Efek Suara"}
              className={`p-2 rounded-full border transition-all flex items-center justify-center cursor-pointer ${
                isAudioMuted
                  ? "bg-rose-900 border-rose-800 text-rose-200"
                  : "bg-[#fde047] text-[#1e3a8a] border-transparent hover:bg-yellow-300"
              }`}
            >
              {isAudioMuted ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>

            {/* Fullscreen Button */}
            <button
              id="btn-fullscreen-toggle"
              onClick={toggleFullscreen}
              title="Mode Layar Penuh"
              className="p-2 bg-[#fde047] text-[#1e3a8a] border-transparent hover:bg-yellow-300 rounded-full transition-all flex items-center justify-center cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize className="w-4 h-4 text-[#1e3a8a]" />
              ) : (
                <Maximize className="w-4 h-4" />
              )}
            </button>

            {/* Responsive Hamburger Toggle Mobile */}
            <button
              id="btn-hamburger-mobile-toggle"
              onClick={() => { playClick(); setMobileMenuOpen(!mobileMenuOpen); }}
              className="p-2 lg:hidden bg-slate-800 border-transparent text-white rounded-full hover:bg-slate-700 transition-all flex items-center justify-center cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE COLLAPSIBLE DRAWER DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-blue-952 border-b border-blue-800 text-white overflow-hidden"
          >
            <div className="p-4 flex flex-col gap-2">
              {menuItems.map((item) => {
                const ItemIcon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`mobile-nav-tab-${item.id}`}
                    onClick={() => handleMenuNavigation(item.id)}
                    className={`w-full p-3.5 rounded-xl font-bold flex items-center gap-3 transition-colors text-left text-sm cursor-pointer ${
                      isActive 
                        ? "bg-yellow-405 text-slate-900 border-l-4 border-yellow-500 font-extrabold bg-yellow-400" 
                        : "hover:bg-blue-800 text-blue-200"
                    }`}
                  >
                    <ItemIcon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DYNAMIC MAIN CONTENT SHELL CANVAS */}
      <main className="flex-grow py-8 px-4 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            {activeTab === "beranda" && (
              <Beranda 
                progress={progress} 
                onNavigate={(destination) => {
                  setActiveTab(destination);
                  handleVisitSection(destination);
                }} 
              />
            )}

            {activeTab === "materi" && (
              <Materi 
                onProgressUpdate={handleVisitSection} 
              />
            )}

            {activeTab === "contoh" && (
              <ContohSoal 
                onProgressUpdate={handleVisitSection} 
              />
            )}

            {activeTab === "kuis" && (
              <Kuis 
                studentName={progress.studentName}
                studentClass={progress.studentClass}
                onSaveIdentity={handleUpdateIdentity}
                onQuizComplete={handleQuizComplete}
                onNavigate={(dest) => {
                  setActiveTab(dest);
                  handleVisitSection(dest);
                }}
              />
            )}

            {activeTab === "sertifikat" && (
              <HasilSkor 
                progress={progress}
                onNavigate={(dest) => {
                  setActiveTab(dest);
                  handleVisitSection(dest);
                }}
                onResetProgress={handleResetAllProgress}
              />
            )}

            {activeTab === "pengembang" && (
              <Pengembang />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Persistent global mini floating helper banner at the very bottom right for UX */}
      <div className="fixed bottom-4 right-4 z-40 hidden sm:flex items-center gap-1.5 p-2 bg-slate-900/90 text-white rounded-lg border border-slate-700 backdrop-blur shadow-lg text-[10px] font-mono select-none">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse inline-block"></span>
        <span>MY SCHOOL SPA: READY</span>
      </div>

    </div>
  );
}
