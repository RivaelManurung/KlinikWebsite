"use client"

import { useState, useEffect } from "react"
import { Volume2, Clock, Calendar, Activity, UserCheck, MapPin } from "lucide-react"

/**
 * CLEAN PROFESSIONAL MEDICAL DISPLAY
 * Optimized for readability, professionalism, and clean aesthetics.
 * Uses a white theme with medical blue accents.
 */

export default function QueueMonitorPage() {
  const [mounted, setMounted] = useState(false)
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    setTimeout(() => setMounted(true), 0)
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  if (!mounted) return null

  const currentCalls = [
    {
      poli: "Poli Umum",
      no: "A-012",
      room: "Ruang 01",
      color: "text-blue-600",
      bg: "bg-blue-600",
      light: "bg-blue-50"
    },
    {
      poli: "Poli Gigi",
      no: "B-005",
      room: "Ruang 02",
      color: "text-emerald-600",
      bg: "bg-emerald-600",
      light: "bg-emerald-50"
    },
    {
      poli: "Poli KIA",
      no: "C-002",
      room: "Ruang 03",
      color: "text-rose-600",
      bg: "bg-rose-600",
      light: "bg-rose-50"
    },
  ]

  const history = [
    { no: "A-011", poli: "Umum", time: "10:25" },
    { no: "B-004", poli: "Gigi", time: "10:20" },
    { no: "A-010", poli: "Umum", time: "10:15" },
    { no: "C-001", poli: "KIA", time: "10:10" },
    { no: "A-009", poli: "Umum", time: "10:05" },
  ]

  return (
    <div className="h-screen bg-[#F8FAFC] text-slate-900 flex flex-col overflow-hidden font-sans">

      {/* HEADER SECTION */}
      <header className="bg-white px-10 py-6 border-b border-slate-200 flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center gap-6">
          <div className="bg-blue-600 p-3 rounded-2xl shadow-lg shadow-blue-100">
            <Activity className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-800 tracking-tight leading-none uppercase">Monitoring Antrean</h1>
            <p className="text-slate-400 text-sm font-bold tracking-widest mt-1 uppercase">Klinik Pratama Sehat Sejahtera</p>
          </div>
        </div>

        <div className="flex items-center gap-10">
          <div className="text-right">
            <div className="flex items-center gap-2 justify-end text-slate-400 font-bold text-xs uppercase tracking-widest mb-1" suppressHydrationWarning>
              <Calendar className="h-4 w-4" />
              {time.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </div>
            <div className="flex items-center gap-3 text-5xl font-black text-slate-800 tabular-nums tracking-tighter" suppressHydrationWarning>
              <Clock className="h-8 w-8 text-blue-600" />
              {time.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 grid grid-cols-12 overflow-hidden p-8 gap-8">

        {/* LEFT COLUMN: ACTIVE CALLS (GRID STYLE) */}
        <div className="col-span-9 grid grid-rows-3 gap-6">
          {currentCalls.map((call, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex items-stretch overflow-hidden group transition-all duration-300">
              {/* LABEL BLOCK */}
              <div className={`${call.light} w-[28%] flex flex-col items-center justify-center p-8 border-r border-slate-100`}>
                <div className={`${call.bg} px-4 py-1 rounded-full text-white text-[10px] font-black uppercase tracking-widest mb-4 shadow-sm`}>
                  Poliklinik
                </div>
                <h2 className={`text-4xl font-black ${call.color} text-center leading-tight uppercase`}>
                  {call.poli}
                </h2>
              </div>

              {/* NUMBER BLOCK (PRIMARY) */}
              <div className="flex-1 flex flex-col items-center justify-center p-6 relative">
                <span className="text-slate-300 font-black uppercase tracking-[0.3em] text-xs absolute top-8">Nomor Antrean</span>
                <span className={`text-[12rem] font-black leading-none ${call.color} tracking-tighter tabular-nums drop-shadow-sm`}>
                  {call.no}
                </span>
              </div>

              {/* ROOM BLOCK */}
              <div className="w-[22%] bg-slate-50 flex flex-col items-center justify-center p-8 border-l border-slate-100">
                <div className="flex items-center gap-2 text-slate-400 font-bold text-xs uppercase tracking-widest mb-3">
                  <MapPin className="h-4 w-4" /> Lokasi
                </div>
                <span className="text-4xl font-black text-slate-800 uppercase tracking-tight">
                  {call.room}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT COLUMN: HISTORY & STATS */}
        <aside className="col-span-3 flex flex-col gap-8">
          <div className="bg-white border border-slate-200 rounded-[2.5rem] shadow-sm flex-1 flex flex-col overflow-hidden">
            <div className="p-8 border-b border-slate-50 bg-slate-50/50 flex items-center justify-between">
              <h3 className="font-black text-slate-800 flex items-center gap-3 uppercase text-sm tracking-widest">
                <Volume2 className="h-5 w-5 text-blue-600" /> Riwayat
              </h3>
              <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
            </div>

            <div className="flex-1 overflow-y-auto">
              <div className="divide-y divide-slate-50">
                {history.map((h, i) => (
                  <div key={i} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-2xl bg-slate-50 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                        <UserCheck className="h-6 w-6 text-slate-400 group-hover:text-white" />
                      </div>
                      <div>
                        <span className="text-2xl font-black text-slate-800 block leading-none mb-1">{h.no}</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{h.poli}</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-black font-mono text-slate-300">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 bg-blue-600 m-4 rounded-[2rem] shadow-lg shadow-blue-200">
              <p className="text-blue-100 text-[10px] font-black uppercase tracking-widest mb-1">Total Terlayani</p>
              <h4 className="text-4xl font-black text-white">248 <span className="text-sm font-bold text-blue-200">Pasien</span></h4>
            </div>
          </div>
        </aside>

      </main>

      {/* FOOTER: RUNNING TEXT SECTION */}
      <footer className="bg-slate-900 px-10 h-24 flex items-center gap-10 overflow-hidden shadow-2xl relative">
        <div className="flex items-center gap-4 border-r border-white/10 pr-10 z-10 bg-slate-900">
          <div className="h-10 w-10 bg-blue-600 rounded-xl flex items-center justify-center">
            <Volume2 className="h-5 w-5 text-white" />
          </div>
          <span className="text-white font-black uppercase tracking-widest text-sm">Info</span>
        </div>

        <div className="flex-1 overflow-hidden">
          <div className="flex items-center gap-20 whitespace-nowrap animate-marquee text-2xl font-bold text-white/80">
            <span>Mohon tunjukkan kartu identitas saat pendaftaran ulang di loket poliklinik</span>
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            <span>Kesehatan anda adalah prioritas kami. Gunakan masker di area klinik.</span>
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            <span>Jam operasional poliklinik: Senin - Sabtu (08:00 - 16:00 WIB)</span>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        
        body {
          font-family: 'Plus Jakarta Sans', sans-serif;
          background-color: #F8FAFC;
        }

        @keyframes marquee {
          0% { transform: translateX(30%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          animation: marquee 35s linear infinite;
        }
      `}</style>
    </div>
  )
}
