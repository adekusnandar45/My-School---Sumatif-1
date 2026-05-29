import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Volume2, 
  MapPin, 
  BookOpen, 
  Users, 
  Puzzle, 
  ArrowLeft, 
  ArrowRight, 
  Compass, 
  RotateCcw,
  Sparkles,
  HelpCircle
} from "lucide-react";
import { playClick, playVoice } from "../utils/audio";

interface MateriProps {
  onProgressUpdate: (section: string) => void;
}

export default function Materi({ onProgressUpdate }: MateriProps) {
  const [activeTab, setActiveTab] = useState<"rooms" | "roles" | "association" | "prepositions" | "simulation">("rooms");

  // State for interactive features
  const [selectedRoomIdx, setSelectedRoomIdx] = useState(0);
  const [flippedCardId, setFlippedCardId] = useState<string | null>(null);
  const [simSelectedRoom, setSimSelectedRoom] = useState<string>("classroom");

  // Let the parent know they visited the Materi section to update progress!
  useState(() => {
    onProgressUpdate("materi");
  });

  // Material Data
  const roomsData = [
    {
      id: "classroom",
      name: "Classroom",
      meaning: "Ruang Kelas",
      function: "Tempat siswa belajar bersama guru.",
      englishFunc: "A place where students study with the teacher.",
      color: "from-blue-550 to-blue-650 bg-blue-500",
      roles: "Students & Teacher",
      things: ["Whiteboard", "Desks", "Chairs", "Books"],
      icon: "🏫"
    },
    {
      id: "library",
      name: "Library",
      meaning: "Perpustakaan",
      function: "Tempat untuk membaca buku dan meminjam buku.",
      englishFunc: "A place to read and borrow books.",
      color: "from-emerald-500 to-teal-600 bg-emerald-500",
      roles: "Librarian (Pustakawan)",
      things: ["Story books", "Shelves", "Catalogues", "Reading tables"],
      icon: "📚"
    },
    {
      id: "canteen",
      name: "Canteen",
      meaning: "Kantin",
      function: "Tempat untuk membeli makanan dan minuman saat istirahat.",
      englishFunc: "A place to buy food and drinks during break time.",
      color: "from-amber-400 to-orange-500 bg-amber-500",
      roles: "Seller & Canteen Staff",
      things: ["Stalls", "Food trays", "Snacks", "Drinks"],
      icon: "🍔"
    },
    {
      id: "laboratory",
      name: "Laboratory (Lab)",
      meaning: "Laboratorium Sains",
      function: "Tempat untuk melakukan percobaan sains.",
      englishFunc: "A place to perform science experiments.",
      color: "from-purple-500 to-indigo-600 bg-purple-500",
      roles: "Science Teacher & Students",
      things: ["Flasks", "Microscope", "Test tubes", "Chemicals"],
      icon: "🧪"
    },
    {
      id: "computer_room",
      name: "Computer Room",
      meaning: "Ruang Komputer",
      function: "Tempat untuk belajar menggunakan komputer.",
      englishFunc: "A place to learn how to use computers.",
      color: "from-indigo-400 to-blue-600 bg-indigo-500",
      roles: "Computer Teacher & Students",
      things: ["Computers", "Screens", "Keyboards", "Mouse"],
      icon: "💻"
    },
    {
      id: "principal_office",
      name: "Principal's Office",
      meaning: "Ruang Kepala Sekolah",
      function: "Ruangan tempat Kepala Sekolah bekerja.",
      englishFunc: "A room where the Principal works.",
      color: "from-slate-600 to-slate-800 bg-slate-700",
      roles: "Principal (Kepala Sekolah)",
      things: ["Principal desk", "School files", "Certificates", "Sofa"],
      icon: "👔"
    },
    {
      id: "toilet",
      name: "Toilet",
      meaning: "Toilet / Kamar Mandi",
      function: "Tempat untuk buang air kecil atau buang air besar.",
      englishFunc: "A place to wash hands and relieve oneself.",
      color: "from-rose-450 to-pink-600 bg-pink-500",
      roles: "Everyone in school",
      things: ["Sink", "Mirror", "Soap", "Water closet"],
      icon: "🧻"
    }
  ];

  const rolesData = [
    {
      role: "Student",
      meaning: "Siswa/Murid",
      desc: "Belajar di ruang kelas dan mengikuti nasihat guru.",
      room: "Classroom",
      sentence: "The student is writing in the classroom.",
      icon: "🧑‍🎓"
    },
    {
      role: "Teacher",
      meaning: "Guru",
      desc: "Mengajar, mendidik, dan membimbing siswa di sekolah.",
      room: "Classroom",
      sentence: "The teacher teaches English in the classroom.",
      icon: "👩‍🏫"
    },
    {
      role: "Librarian",
      meaning: "Pustakawan",
      desc: "Membantu menata buku dan mencatat peminjaman buku.",
      room: "Library",
      sentence: "The librarian helps Daniel find a story book in the library.",
      icon: "🧙‍♀️"
    },
    {
      role: "Canteen Staff / Seller",
      meaning: "Penjual Kantin",
      desc: "Melayani jual beli makanan sehat untuk siswa saat istirahat.",
      room: "Canteen",
      sentence: "The seller serves delicious noodles in the canteen.",
      icon: "👩‍🍳"
    },
    {
      role: "Principal",
      meaning: "Kepala Sekolah",
      desc: "Memimpin jalannya sekolah dan mengambil keputusan penting.",
      room: "Principal's Office",
      sentence: "The principal works diligently in the principal's office.",
      icon: "💼"
    }
  ];

  const associations = [
    {
      activity: "Where do you buy noodles? 🍜",
      answer: "In the canteen.",
      explanation: "Kamu membeli makanan (seperti mi) di kantin saat jam istirahat."
    },
    {
      activity: "Where do you read story books? 📖",
      answer: "In the library.",
      explanation: "Kamu membaca buku cerita, majalah, atau modul belajar di perpustakaan."
    },
    {
      activity: "Where do you use a microscope? 🧪",
      answer: "In the laboratory.",
      explanation: "Kamu menggunakan mikroskop untuk meneliti benda-benda kecil di laboratorium."
    },
    {
      activity: "Where do you have computer lessons? 🖥️",
      answer: "In the computer room.",
      explanation: "Kamu belajar mengoperasikan komputer dan belajar mengetik di ruang komputer."
    }
  ];

  const prepositions = [
    {
      word: "Next to",
      meaning: "Di sebelah",
      sentence: "The library is next to the classroom.",
      sentenceId: "Perpustakaan ada di sebelah kelas.",
      illustration: { itemA: "Library 📚", itemB: "Classroom 🏫", relation: "side-by-side" }
    },
    {
      word: "Behind",
      meaning: "Di belakang",
      sentence: "The canteen is behind the laboratory.",
      sentenceId: "Kantin ada di belakang laboratorium.",
      illustration: { itemA: "Laboratory 🧪", itemB: "Canteen 🍔", relation: "front-back" }
    },
    {
      word: "In front of",
      meaning: "Di depan",
      sentence: "The student is standing in front of the classroom.",
      sentenceId: "Siswa tersebut berdiri di depan kelas.",
      illustration: { itemA: "Student 🧑‍🎓", itemB: "Classroom 🏫", relation: "front-back" }
    },
    {
      word: "Between",
      meaning: "Di antara",
      sentence: "The computer room is between the library and the toilet.",
      sentenceId: "Ruang komputer ada di antara perpustakaan dan toilet.",
      illustration: { itemA: "Library 📚", itemB: "Computer Room 💻", itemC: "Toilet 🧻", relation: "sandwich" }
    }
  ];

  const handleSpeech = (text: string) => {
    playClick();
    playVoice(text);
  };

  const handleNextRoom = () => {
    playClick();
    setSelectedRoomIdx((prev) => (prev + 1) % roomsData.length);
    setFlippedCardId(null);
  };

  const handlePrevRoom = () => {
    playClick();
    setSelectedRoomIdx((prev) => (prev - 1 + roomsData.length) % roomsData.length);
    setFlippedCardId(null);
  };

  const currentRoom = roomsData[selectedRoomIdx];

  return (
    <div className="max-w-5xl mx-auto px-2 space-y-6 text-left">
      {/* Header Topic Banner */}
      <div className="p-6 bg-[#1e3a8a] text-white rounded-3xl border border-transparent shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-xs font-bold text-[#1e3a8a] uppercase tracking-widest bg-[#fde047] px-3 py-1 rounded-full">
            Topik Pembelajaran
          </span>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight mt-1.5 text-white">
            My School (Sekolahku) 🏫
          </h2>
          <p className="text-[#dbeafe] text-xs sm:text-sm">
            Yuk belajar mengenal tata letak ruangan, pembagian peran, aktivitas pembelajaran, dan preposisi di sekolah!
          </p>
        </div>
        
        {/* Helper sound hint */}
        <div className="flex items-center gap-2 text-xs bg-[#dbeafe]/10 p-2.5 rounded-xl border border-[#dbeafe]/20 text-[#fde047]">
          <Volume2 className="w-5 h-5 text-[#fde047] shrink-0" />
          <span>Klik tombol <b>Dengarkan</b> untuk suara Bahasa Inggris asli!</span>
        </div>
      </div>

      {/* Navigasi Horizontal Atas (Top Sub-navigation within Material) */}
      <div className="flex flex-wrap gap-2 p-2 bg-white rounded-2xl border border-black/5 sticky top-[72px] z-20 backdrop-blur-md bg-opacity-95 shadow-sm">
        <button
          onClick={() => { playClick(); setActiveTab("rooms"); }}
          className={`flex-1 min-w-[120px] px-4 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === "rooms"
              ? "bg-[#1e3a8a] text-white shadow-md"
              : "text-slate-600 hover:bg-[#f3f4f6]"
          }`}
        >
          <BookOpen className="w-4 h-4" /> 1. Ruangan
        </button>
        <button
          onClick={() => { playClick(); setActiveTab("roles"); }}
          className={`flex-1 min-w-[120px] px-4 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === "roles"
              ? "bg-[#1e3a8a] text-white shadow-md"
              : "text-slate-600 hover:bg-[#f3f4f6]"
          }`}
        >
          <Users className="w-4 h-4" /> 2. Peran Orang
        </button>
        <button
          onClick={() => { playClick(); setActiveTab("association"); }}
          className={`flex-1 min-w-[120px] px-4 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === "association"
              ? "bg-[#1e3a8a] text-white shadow-md"
              : "text-slate-600 hover:bg-[#f3f4f6]"
          }`}
        >
          <Puzzle className="w-4 h-4" /> 3. Mengaitkan Aktivitas
        </button>
        <button
          onClick={() => { playClick(); setActiveTab("prepositions"); }}
          className={`flex-1 min-w-[120px] px-4 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === "prepositions"
              ? "bg-[#1e3a8a] text-white shadow-md"
              : "text-slate-600 hover:bg-[#f3f4f6]"
          }`}
        >
          <Compass className="w-4 h-4" /> 4. Tata Letak
        </button>
        <button
          onClick={() => { playClick(); setActiveTab("simulation"); }}
          className={`flex-1 min-w-[160px] px-4 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 bg-[#fde047] text-[#1e3a8a] hover:bg-yellow-300 border border-[#fde047] cursor-pointer ${
            activeTab === "simulation"
              ? "ring-4 ring-yellow-300 font-extrabold"
              : ""
          }`}
        >
          <Sparkles className="w-4 h-4" /> 🗺️ Mode Simulasi
        </button>
      </div>

      {/* RENDER ACTIVE TAB */}
      <div className="bg-white rounded-3xl p-6 border border-black/5 shadow-md min-h-[420px] flex flex-col justify-between">
        
        {/* --- TAB 1: COMMON ROOMS FLASHCARD SYSTEM --- */}
        {activeTab === "rooms" && (
          <div className="space-y-6">
            <div className="border-b pb-4 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                  <span>1. Mengenal Ruangan di Sekolah (Common Rooms)</span>
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Gunakan tombol panah atau geser flashcard di bawah untuk menjelajahi ruangan di sekolah kita.
                </p>
              </div>
              <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
                Slide {selectedRoomIdx + 1} of {roomsData.length}
              </span>
            </div>

            {/* Simulated Interactive Card Display */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              
              {/* Prev Button Desktop */}
              <div className="hidden md:flex md:col-span-1 justify-center">
                <button
                  onClick={handlePrevRoom}
                  className="p-3 bg-blue-50 rounded-full text-blue-600 border-2 border-blue-100 hover:bg-blue-100 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-6 h-6" />
                </button>
              </div>

              {/* Main Card */}
              <div className="md:col-span-10 flex flex-col justify-center items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedRoomIdx}
                    initial={{ opacity: 0, scale: 0.95, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="w-full max-w-[460px] h-[340px] perspective-1000 relative cursor-pointer"
                    onClick={() => {
                      playClick();
                      setFlippedCardId((prev) => (prev ? null : currentRoom.id));
                    }}
                  >
                    {/* Inner flippable frame */}
                    <div
                      className={`w-full h-full rounded-3xl shadow-md transition-all duration-500 transform-style-3d border border-black/5 ${
                        flippedCardId === currentRoom.id ? "rotate-y-180" : ""
                      }`}
                    >
                      {/* CARD FRONT SIDE */}
                      <div className="absolute inset-0 backface-hidden rounded-3xl p-6 flex flex-col justify-between text-[#1e3a8a] bg-white border-4 border-[#dbeafe]">
                        <div className="flex justify-between items-start">
                          <span className="text-5xl">{currentRoom.icon}</span>
                          <span className="text-[10px] uppercase font-bold tracking-widest bg-[#dbeafe] px-2 py-1 rounded-full text-[#1e3a8a]">
                            Klik untuk Balik Card
                          </span>
                        </div>

                        <div className="space-y-2 text-center my-auto">
                          <h4 className="text-4xl font-black tracking-tight text-[#1e3a8a]">{currentRoom.name}</h4>
                          <p className="text-xl font-bold text-[#fde047] drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]">({currentRoom.meaning})</p>
                        </div>

                        <div className="flex justify-between items-center bg-[#f3f4f6] p-3 rounded-2xl border border-[#dbeafe]">
                          <div className="text-left text-xs text-[#1e3a8a]">
                            <span className="opacity-80 block font-bold text-[10px] uppercase">Fungsi Utama:</span>
                            <span className="font-semibold">{currentRoom.function}</span>
                          </div>
                          
                          {/* Speak audio trigger */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSpeech(currentRoom.name);
                            }}
                            className="p-3 bg-[#fde047] text-[#1e3a8a] rounded-xl hover:bg-yellow-300 transition-colors shadow-sm ml-2 shrink-0 cursor-pointer"
                          >
                            <Volume2 className="w-5 h-5 text-[#1e3a8a]" />
                          </button>
                        </div>
                      </div>

                      {/* CARD BACK SIDE */}
                      <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl p-6 flex flex-col justify-between text-[#1e3a8a] bg-[#dbeafe] border border-white">
                        <div className="flex justify-between items-start border-b border-[#1e3a8a]/20 pb-2">
                          <h5 className="font-extrabold text-[#1e3a8a] text-lg">📁 Detil Ruangan</h5>
                          <span className="text-xs bg-white text-[#1e3a8a] font-bold px-2.5 py-0.5 rounded-full border border-[#1e3a8a]/10">
                            Info Tambahan
                          </span>
                        </div>

                        <div className="space-y-4 my-auto text-sm text-[#1e3a8a]">
                          <div>
                            <span className="text-[10px] font-bold text-[#1e3a8a]/80 uppercase tracking-wider block">Bahasa Inggris Pronounce:</span>
                            <p className="font-mono text-base font-bold text-[#1e3a8a] flex items-center gap-1.5">
                              {currentRoom.name}
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleSpeech(currentRoom.name);
                                }}
                                className="p-1 bg-white text-[#1e3a8a] rounded hover:bg-[#dbeafe] transition-colors ml-1 cursor-pointer border border-[#1e3a8a]/10"
                              >
                                <Volume2 className="w-4 h-4 text-[#1e3a8a]" />
                              </button>
                            </p>
                          </div>

                          <div>
                            <span className="text-[10px] font-bold text-[#1e3a8a]/80 uppercase tracking-wider block">Penghuni / Roles:</span>
                            <p className="font-bold text-[#1e3a8a]">{currentRoom.roles}</p>
                          </div>

                          <div>
                            <span className="text-[10px] font-bold text-[#1e3a8a]/80 uppercase tracking-wider block">Benda di Ruangan ini (Things):</span>
                            <div className="flex flex-wrap gap-1.5 mt-1">
                              {currentRoom.things.map((t) => (
                                <span key={t} className="bg-white/80 text-[#1e3a8a] text-xs px-2 py-0.5 rounded-lg border border-[#1e3a8a]/10 font-medium">
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="text-center text-[10px] font-bold text-[#1e3a8a]/60">
                          Klik card lagi untuk melihat halaman depan
                        </div>
                      </div>

                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Next Button Desktop */}
              <div className="hidden md:flex md:col-span-1 justify-center">
                <button
                  onClick={handleNextRoom}
                  className="p-3 bg-blue-50 rounded-full text-blue-600 border-2 border-blue-100 hover:bg-blue-100 transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-6 h-6" />
                </button>
              </div>

              {/* Navigation buttons for Mobile (Visible only on short screens) */}
              <div className="flex md:hidden col-span-12 justify-between mt-3 w-full max-w-[460px] mx-auto">
                <button
                  onClick={handlePrevRoom}
                  className="flex-1 py-3 bg-blue-50 rounded-xl text-blue-600 border border-blue-100 flex items-center justify-center gap-2 font-bold text-sm cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" /> Prev
                </button>
                <div className="w-4"></div>
                <button
                  onClick={handleNextRoom}
                  className="flex-1 py-3 bg-blue-50 rounded-xl text-blue-600 border border-blue-100 flex items-center justify-center gap-2 font-bold text-sm cursor-pointer"
                >
                  Next <ArrowRight className="w-5 h-5" />
                </button>
              </div>

            </div>
          </div>
        )}

        {/* --- TAB 2: ROLES OF PEOPLE INTERACTION --- */}
        {activeTab === "roles" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <span>2. Sisapa yang Ada di Ruangan Tersebut? (Roles of People)</span>
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Setiap lokasi sekolah memiliki orang-orang khusus yang memiliki peran penting.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {rolesData.map((roleObj, idx) => (
                <motion.div
                  key={roleObj.role}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="bg-white border-2 border-slate-200 shadow-sm rounded-2xl p-5 hover:border-blue-400 transition-all flex flex-col justify-between"
                >
                  <div className="text-center space-y-3">
                    <span className="text-4xl block">{roleObj.icon}</span>
                    <div>
                      <h4 className="font-extrabold text-lg text-slate-800 leading-tight">
                        {roleObj.role}
                      </h4>
                      <p className="text-xs font-semibold text-blue-600">({roleObj.meaning})</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 text-center leading-relaxed my-3 px-1">
                    {roleObj.desc}
                  </p>

                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-center space-y-2 mt-auto">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">
                      Bekerja di:
                    </div>
                    <span className="inline-block bg-blue-50 border border-blue-200 text-blue-800 font-extrabold text-[10px] px-2.5 py-1 rounded-full uppercase leading-none">
                      {roleObj.room}
                    </span>

                    {/* Speech buttons */}
                    <button
                      id={`btn-speech-role-${idx}`}
                      onClick={() => handleSpeech(`The ${roleObj.role} works in the ${roleObj.room}`)}
                      className="w-full mt-1.5 py-1.5 bg-yellow-400 hover:bg-yellow-300 text-slate-900 border-b-2 border-yellow-600 text-[10px] font-bold rounded-lg flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Dengarkan Contoh
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* --- TAB 3: ASSOCIATION TRIVIA BLOCKS --- */}
        {activeTab === "association" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <span>3. Mengaitkan Aktivitas (Activity Association)</span>
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Kuis interaktif mini: Mari hubungkan aktivitas penting dengan nama ruangannya!
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {associations.map((assoc, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 border-2 border-slate-100 rounded-3xl p-6 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between shadow-sm"
                >
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-blue-600 uppercase tracking-wider bg-blue-50 px-2 rounded">
                      Pertanyaan {idx + 1}
                    </span>
                    <p className="text-base font-extrabold text-slate-800">
                      {assoc.activity}
                    </p>
                    <p className="text-xs text-slate-500 font-normal">
                      Indonesian: {assoc.explanation}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 shrink-0 w-full md:w-auto">
                    <div className="bg-emerald-100 border-2 border-emerald-300 text-emerald-800 text-sm font-extrabold px-5 py-3 rounded-2xl flex items-center gap-1.5 shadow-sm text-center justify-center">
                      ⭐ {assoc.answer}
                    </div>

                    <button
                      id={`btn-speech-assoc-${idx}`}
                      onClick={() => handleSpeech(`${assoc.activity} Response: ${assoc.answer}`)}
                      className="py-2 px-4 bg-yellow-400 hover:bg-yellow-300 text-slate-900 border-b-2 border-yellow-600 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" /> Dengarkan Suara
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- TAB 4: PREPOSITION (SPATIAL AWARENESS) --- */}
        {activeTab === "prepositions" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <span>4. Memahami Tata Letak (Spatial Awareness)</span>
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Gunakan preposisi letak di bawah ini untuk menunjukkan di mana lokasi sebuah ruangan berada.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {prepositions.map((prep, idx) => (
                <div
                  key={prep.word}
                  className="p-5 rounded-2xl border-2 border-slate-200 bg-white shadow-sm hover:border-blue-400 transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="flex items-start justify-between border-b pb-2">
                    <div>
                      <h4 className="text-lg font-black text-blue-700 flex items-center gap-1.5">
                        {prep.word}
                      </h4>
                      <p className="text-xs font-bold text-slate-500">artinya: <span className="text-slate-800">{prep.meaning}</span></p>
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-400">Preposition 0{idx + 1}</span>
                  </div>

                  {/* Verbal example */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 justify-between">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Contoh Kalimat:</span>
                      <button
                        id={`btn-speech-prep-${idx}`}
                        onClick={() => handleSpeech(prep.sentence)}
                        className="py-1 px-2.5 bg-yellow-400 hover:bg-yellow-300 rounded-lg text-[10px] font-bold text-slate-950 flex items-center gap-1 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Listen
                      </button>
                    </div>
                    <p className="text-sm font-extrabold text-blue-900 leading-snug">
                      "{prep.sentence}"
                    </p>
                    <p className="text-xs text-slate-500 leading-snug">
                      Bahasa: {prep.sentenceId}
                    </p>
                  </div>

                  {/* Custom Graphic Mini Grid according to Relation to teach kids spatial details */}
                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/60 flex items-center justify-center min-h-[70px]">
                    {prep.illustration.relation === "side-by-side" && (
                      <div className="flex gap-2 w-full text-center text-xs font-bold font-mono">
                        <div className="flex-1 p-2 bg-blue-100 text-blue-800 rounded-xl border border-blue-200">
                          {prep.illustration.itemA}
                        </div>
                        <div className="flex-1 p-2 bg-emerald-100 text-emerald-800 rounded-xl border border-emerald-200">
                          {prep.illustration.itemB}
                        </div>
                      </div>
                    )}

                    {prep.illustration.relation === "front-back" && (
                      <div className="flex flex-col gap-1.5 w-full max-w-[240px] text-center text-xs font-bold font-mono">
                        <div className="p-1.5 bg-orange-100 text-orange-850 rounded-lg border border-orange-200">
                          {prep.word === "Behind" ? prep.illustration.itemB : prep.illustration.itemA} (di belakang)
                        </div>
                        <div className="p-1.5 bg-purple-100 text-purple-800 rounded-lg border border-purple-200">
                          {prep.word === "Behind" ? prep.illustration.itemA : prep.illustration.itemB} (di depan)
                        </div>
                      </div>
                    )}

                    {prep.illustration.relation === "sandwich" && (
                      <div className="flex gap-1.5 w-full text-center text-[10px] sm:text-xs font-bold font-mono">
                        <div className="flex-1 p-1 bg-teal-150 text-teal-800 rounded-lg border border-teal-200">
                          {prep.illustration.itemA}
                        </div>
                        <div className="flex-1.2 p-1.5 bg-indigo-150 text-indigo-900 rounded-xl border-2 border-indigo-400 bg-indigo-50 leading-tight">
                          {prep.illustration.itemB} <span className="block text-[8px] text-indigo-500">(Di Tengah/Between)</span>
                        </div>
                        <div className="flex-1 p-1 bg-pink-100 text-pink-800 rounded-lg border border-pink-200">
                          {prep.illustration.itemC}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- TAB 5: EXPLORATION MODE - MINI SIMULATOR --- */}
        {activeTab === "simulation" && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2 border-b pb-4">
              <div>
                <span className="text-xs font-bold text-yellow-600 bg-yellow-100 border border-yellow-200 px-2 py-0.5 rounded uppercase tracking-wider inline-block">
                  Simulasi Interaktif
                </span>
                <h3 className="text-xl font-bold text-slate-800 mt-1">
                  🗺️ Mini Peta Sekolahku (My School Exploration Map)
                </h3>
              </div>
              <p className="text-xs text-slate-500 max-w-[400px]">
                Ketuk ruangan pada peta tata letak di bawah untuk menyelidiki data, perwakilan orang, fungsi, benda serta mendengarkan kosa katanya!
              </p>
            </div>

            {/* Layout Simulation Area */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              
              {/* Map Canvas (Left Column) */}
              <div className="lg:col-span-7 bg-slate-900 border-4 border-slate-700 rounded-3xl p-4 flex flex-col justify-between space-y-4">
                
                {/* School title ceiling */}
                <div className="text-center py-2 bg-blue-952/40 rounded-xl border border-blue-800/25">
                  <h5 className="font-mono text-xs font-extrabold text-blue-400 tracking-widest uppercase">
                    🏫 ELEMENTARY SCHOOL MAIN BUILDING
                  </h5>
                </div>

                {/* THE GRID INTERACTION MAP */}
                <div className="grid grid-cols-3 gap-2.5">
                  {/* Row 1 */}
                  <button
                    onClick={() => {
                      playClick();
                      setSimSelectedRoom("principal_office");
                      playVoice("Principal's Office");
                    }}
                    className={`p-3.5 rounded-2xl border-2 font-mono text-center flex flex-col justify-center items-center gap-1.5 cursor-pointer h-24 transition-all ${
                      simSelectedRoom === "principal_office"
                        ? "bg-slate-700 border-yellow-400 ring-4 ring-yellow-400/40 scale-95"
                        : "bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-750"
                    }`}
                  >
                    <span className="text-2xl">👔</span>
                    <span className="text-[10px] font-bold uppercase truncate w-full">Principal Off.</span>
                  </button>

                  <button
                    onClick={() => {
                      playClick();
                      setSimSelectedRoom("laboratory");
                      playVoice("Laboratory");
                    }}
                    className={`p-3.5 rounded-2xl border-2 font-mono text-center flex flex-col justify-center items-center gap-1.5 cursor-pointer h-24 transition-all ${
                      simSelectedRoom === "laboratory"
                        ? "bg-purple-650 border-yellow-400 ring-4 ring-yellow-400/40 scale-95"
                        : "bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-750"
                    }`}
                  >
                    <span className="text-2xl">🧪</span>
                    <span className="text-[10px] font-bold uppercase truncate w-full">Laboratory</span>
                  </button>

                  <button
                    onClick={() => {
                      playClick();
                      setSimSelectedRoom("library");
                      playVoice("Library");
                    }}
                    className={`p-3.5 rounded-2xl border-2 font-mono text-center flex flex-col justify-center items-center gap-1.5 cursor-pointer h-24 transition-all ${
                      simSelectedRoom === "library"
                        ? "bg-emerald-650 border-yellow-400 ring-4 ring-yellow-400/40 scale-95"
                        : "bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-750"
                    }`}
                  >
                    <span className="text-2xl">📚</span>
                    <span className="text-[10px] font-bold uppercase truncate w-full">Library</span>
                  </button>

                  {/* Row 2 */}
                  <button
                    onClick={() => {
                      playClick();
                      setSimSelectedRoom("computer_room");
                      playVoice("Computer Room");
                    }}
                    className={`p-3.5 rounded-2xl border-2 font-mono text-center flex flex-col justify-center items-center gap-1.5 cursor-pointer h-24 transition-all ${
                      simSelectedRoom === "computer_room"
                        ? "bg-indigo-650 border-yellow-400 ring-4 ring-yellow-400/40 scale-95"
                        : "bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-750"
                    }`}
                  >
                    <span className="text-2xl">💻</span>
                    <span className="text-[10px] font-bold uppercase truncate w-full">Computer Rm.</span>
                  </button>

                  <div className="bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-center p-2 text-[10px] text-slate-500 font-mono text-center">
                    廊下<br />(Main Corridor/Hallway)
                  </div>

                  <button
                    onClick={() => {
                      playClick();
                      setSimSelectedRoom("classroom");
                      playVoice("Classroom");
                    }}
                    className={`p-3.5 rounded-2xl border-2 font-mono text-center flex flex-col justify-center items-center gap-1.5 cursor-pointer h-24 transition-all ${
                      simSelectedRoom === "classroom"
                        ? "bg-blue-650 border-yellow-400 ring-4 ring-yellow-400/40 scale-95"
                        : "bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-750"
                    }`}
                  >
                    <span className="text-2xl">🏫</span>
                    <span className="text-[10px] font-bold uppercase truncate w-full">Classroom</span>
                  </button>

                  {/* Row 3 */}
                  <button
                    onClick={() => {
                      playClick();
                      setSimSelectedRoom("toilet");
                      playVoice("Toilet");
                    }}
                    className={`p-3.5 rounded-2xl border-2 font-mono text-center flex flex-col justify-center items-center gap-1.5 cursor-pointer h-24 transition-all ${
                      simSelectedRoom === "toilet"
                        ? "bg-pink-650 border-yellow-400 ring-4 ring-yellow-400/40 scale-95"
                        : "bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-750"
                    }`}
                  >
                    <span className="text-2xl">🧻</span>
                    <span className="text-[10px] font-bold uppercase truncate w-full">Toilet</span>
                  </button>

                  <div className="bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-center p-2 text-[10px] text-slate-500 font-mono text-center">
                    🏢 Entrance / Lobby
                  </div>

                  <button
                    onClick={() => {
                      playClick();
                      setSimSelectedRoom("canteen");
                      playVoice("Canteen");
                    }}
                    className={`p-3.5 rounded-2xl border-2 font-mono text-center flex flex-col justify-center items-center gap-1.5 cursor-pointer h-24 transition-all ${
                      simSelectedRoom === "canteen"
                        ? "bg-amber-550 border-yellow-400 ring-4 ring-yellow-400/40 scale-95"
                        : "bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-750"
                    }`}
                  >
                    <span className="text-2xl">🍔</span>
                    <span className="text-[10px] font-bold uppercase truncate w-full">Canteen</span>
                  </button>
                </div>

                {/* Spatial helper prompt */}
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-[10px] font-mono text-slate-400">
                  <span className="text-yellow-400 font-bold block mb-1">🗺️ SPATIAL RELATIONS LOG:</span>
                  1. Library is <span className="text-white">next to</span> the Classroom.<br />
                  2. Canteen is <span className="text-white">behind</span> the Laboratory.<br />
                  3. Hallway is <span className="text-white">between</span> Computer Room and Classroom.
                </div>
              </div>

              {/* Data Inspector Pane (Right Column) */}
              <div className="lg:col-span-5 bg-slate-50 border-2 border-slate-200 rounded-3xl p-5 flex flex-col justify-between">
                {(() => {
                  const inspectorRoomObj = roomsData.find((r) => r.id === simSelectedRoom) || roomsData[0];
                  return (
                    <div className="space-y-4 text-slate-800 h-full flex flex-col justify-between">
                      <div className="space-y-3">
                        {/* Title ceiling inside inspector */}
                        <div className="flex items-center gap-3 bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
                          <span className="text-4xl">{inspectorRoomObj.icon}</span>
                          <div>
                            <h4 className="text-2xl font-extrabold text-slate-900 tracking-tight leading-none">
                              {inspectorRoomObj.name}
                            </h4>
                            <p className="text-sm text-blue-600 font-bold mt-1">({inspectorRoomObj.meaning})</p>
                          </div>
                        </div>

                        {/* Speech controller */}
                        <div className="flex items-center justify-between gap-1 bg-yellow-50 p-2.5 rounded-xl border border-yellow-200/50">
                          <span className="text-xs font-bold text-yellow-800">Ucapkan Kosa Kata:</span>
                          <button
                            onClick={() => handleSpeech(inspectorRoomObj.name)}
                            className="px-3 py-1.5 bg-yellow-400 hover:bg-yellow-300 rounded-lg text-xs font-extrabold text-slate-900 flex items-center gap-1 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" /> Speak
                          </button>
                        </div>

                        {/* Functions and details inside inspector view */}
                        <div className="space-y-2 text-xs">
                          <div>
                            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Fungsi (Indonesian):</span>
                            <p className="text-slate-700 font-bold leading-relaxed">{inspectorRoomObj.function}</p>
                          </div>
                          
                          <div>
                            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block font-serif">Function (English description):</span>
                            <div className="flex gap-1.5 justify-between items-center bg-white border rounded-xl p-2.5 mt-0.5 shadow-sm">
                              <p className="italic text-slate-600 leading-snug font-serif pr-2">"{inspectorRoomObj.englishFunc}"</p>
                              <button
                                onClick={() => handleSpeech(inspectorRoomObj.englishFunc)}
                                className="p-1 px-2 bg-blue-50 hover:bg-blue-100 border text-blue-800 rounded font-semibold text-[10px] shrink-0 cursor-pointer"
                              >
                                Listen
                              </button>
                            </div>
                          </div>

                          <div>
                            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Penghuni Utama (Roles):</span>
                            <span className="inline-block mt-0.5 bg-blue-100/60 border border-blue-200 text-blue-900 px-3 py-1 rounded-full font-bold">
                              👤 {inspectorRoomObj.roles}
                            </span>
                          </div>

                          <div>
                            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Benda-Benda (Things):</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {inspectorRoomObj.things.map((t) => (
                                <span key={t} className="bg-slate-200 text-slate-700 text-[10px] px-2 py-0.5 rounded font-mono">
                                  • {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Simulation Reset instruction */}
                      <div className="text-center text-[10px] text-slate-400 font-medium pt-3 border-t">
                        Sangat seru! Terus ketuk objek peta untuk belajar lebih banyak.
                      </div>
                    </div>
                  );
                })()}
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
