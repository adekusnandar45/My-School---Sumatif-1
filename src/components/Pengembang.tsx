import { motion } from "motion/react";
import { GraduationCap, Heart, Mail, Share2, Award, Star, Compass, Play } from "lucide-react";
import { playClick } from "../utils/audio";

export default function Pengembang() {
  return (
    <div className="max-w-4xl mx-auto px-2 space-y-8 text-left">
      
      {/* 1. TOP HEADER BANNER */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#1e3a8a] text-white p-8 rounded-[32px] border border-transparent shadow-sm text-center space-y-4"
      >
        <div className="w-16 h-16 bg-[#dbeafe]/20 border border-[#dbeafe]/35 rounded-full flex items-center justify-center mx-auto text-4xl">
          👩‍🏫
        </div>
        <div className="space-y-1.5">
          <h2 className="text-3xl font-black tracking-tight text-white">Profil Tim Pengembang</h2>
          <p className="text-[#dbeafe] text-xs sm:text-sm font-semibold">
            Aplikasi Pembelajaran Mandiri Interaktif Sumatif 1 Bahasa Inggris - My School (Kelas III SD)
          </p>
        </div>
        <div className="flex justify-center flex-wrap gap-2 pt-2">
          <span className="bg-[#dbeafe] px-3 py-1 rounded-full text-xs font-black text-[#1e3a8a] border border-[#dbeafe]/10">
            Kurikulum Merdeka Sumatif 1
          </span>
          <span className="bg-pink-100/10 px-3 py-1 rounded-full text-xs font-semibold text-pink-300 border border-pink-100/25">
            Pecinta Bahasa Inggris SD
          </span>
        </div>
      </motion.div>

      {/* 2. DUAL PROFILES GRID (Bunda Ana & GURU Di Rumah) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* PROFILE 1: BUNDA ANA */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white border border-black/5 rounded-[32px] p-6 shadow-sm hover:border-[#1e3a8a] transition-all text-center flex flex-col justify-between space-y-6"
        >
          <div className="space-y-4">
            <div className="relative inline-block">
              <div className="w-24 h-24 bg-pink-100 rounded-full flex items-center justify-center text-5xl mx-auto border border-pink-300/30 shadow-inner">
                👵
              </div>
              <span className="absolute bottom-0 right-0 p-1.5 bg-[#1e3a8a] text-white rounded-full border border-white">
                <Heart className="w-4 h-4 fill-current text-white animate-pulse" />
              </span>
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-black text-[#1e3a8a] tracking-tight">Bunda Ana</h3>
              <p className="text-xs font-bold text-pink-700 bg-pink-50 px-2.5 py-0.5 rounded-full inline-block">
                Pengembang Konten & Guru Utama
              </p>
            </div>

            <p className="text-xs sm:text-sm text-slate-650 leading-relaxed font-normal">
              Bunda Ana adalah guru ahli sekolah dasar yang sangat peduli dengan perkembangan belajar anak-anak di Indonesia. Bunda Ana merancang materi pelajaran Bahasa Inggris "My School" di atas agar mudah dimengerti, edukatif, dan menyenangkan bagi siswa kelas III SD.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1"><Award className="w-4 h-4 text-pink-500" /> Ahli Bahasa Anak</span>
            <span className="flex items-center gap-1 font-mono hover:text-[#1e3a8a] text-xs">bunda.ana@email.com</span>
          </div>
        </motion.div>

        {/* PROFILE 2: GURU DI RUMAH */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white border border-black/5 rounded-[32px] p-6 shadow-sm hover:border-[#1e3a8a] transition-all text-center flex flex-col justify-between space-y-6"
        >
          <div className="space-y-4">
            <div className="relative inline-block">
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center text-5xl mx-auto border border-blue-300/30 shadow-inner">
                👨‍🏫
              </div>
              <span className="absolute bottom-0 right-0 p-1.5 bg-[#1e3a8a] text-white rounded-full border border-white">
                <GraduationCap className="w-4 h-4 text-white" />
              </span>
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-black text-[#1e3a8a] tracking-tight">GURU Di Rumah</h3>
              <p className="text-xs font-bold text-[#1e3a8a] bg-[#dbeafe] px-2.5 py-0.5 rounded-full inline-block">
                Media Pendidikan Online
              </p>
            </div>

            <p className="text-xs sm:text-sm text-slate-650 leading-relaxed font-normal">
              GURU Di Rumah adalah platform pendidikan inklusif yang bertujuan mendampingi siswa belajar mandiri langsung dari rumah dengan modul interaktif bermutu tinggi. Platform ini berdedikasi membangun kebiasaan belajar positif anak di era digital.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1"><Compass className="w-4 h-4 text-[#1e3a8a]" /> Platform Interaktif</span>
            <span className="flex items-center gap-1 font-mono hover:text-[#1e3a8a] text-xs">guru.dirumah@email.com</span>
          </div>
        </motion.div>

      </div>

      {/* 3. CORE APPLICATION INFORMATION */}
      <div className="bg-white rounded-[32px] p-6 border border-black/5 shadow-sm space-y-4">
        <h4 className="text-lg font-black text-[#1e3a8a]">📋 Metadata Aplikasi & Lisensi</h4>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 bg-[#fdf2f8]/60 rounded-xl border border-pink-200/10 space-y-1">
            <span className="font-extrabold text-pink-600 block uppercase">NAMA MEDIA</span>
            <p className="font-bold text-[#1e3a8a]">Media Pembelajaran B.Ing Sumatif 1 (My School)</p>
          </div>
          <div className="p-3.5 bg-[#fdf2f8]/60 rounded-xl border border-pink-200/10 space-y-1">
            <span className="font-extrabold text-pink-600 block uppercase">SASARAN PENGGUNA</span>
            <p className="font-bold text-[#1e3a8a]">Siswa Kelas III (Tiga) Sekolah Dasar</p>
          </div>
          <div className="p-3.5 bg-[#fdf2f8]/60 rounded-xl border border-pink-200/10 space-y-1">
            <span className="font-extrabold text-pink-600 block uppercase">FITUR UTAMA</span>
            <p className="font-bold text-[#1e3a8a]">Voice engine TTS, 45 kuis otomatis, sertifikat kompetensi</p>
          </div>
          <div className="p-3.5 bg-[#fdf2f8]/60 rounded-xl border border-pink-200/10 space-y-1">
            <span className="font-extrabold text-pink-600 block uppercase">METODE STABILISASI</span>
            <p className="font-bold text-[#1e3a8a]">Kamera dinamis, lencana lencana tersinkronisasi localStorage</p>
          </div>
        </div>
      </div>

      {/* 4. FOOTER CREDIT ROW / INSTRUCTIONS SUMMARY */}
      <footer className="text-center pt-2 pb-6 space-y-1.5 border-t border-slate-200">
        <p className="text-xs text-slate-400 leading-none">
          © 2026 Media Pembelajaran Sumatif 1. Hak Cipta Dilindungi Undang-Undang.
        </p>
        <p className="text-[10px] text-slate-400 font-bold flex items-center justify-center gap-1 leading-none uppercase tracking-widest">
          Created with <Heart className="w-3.5 h-3.5 text-rose-500 fill-current animate-pulse" /> by Bunda Ana x GURU Di Rumah
        </p>
      </footer>

    </div>
  );
}
