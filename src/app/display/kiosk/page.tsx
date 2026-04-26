"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Pill, Activity, Baby, ArrowRight, Printer, CheckCircle2, Info, Clock, ShieldCheck } from "lucide-react"
import { toast } from "sonner"

export default function KioskPage() {
  const [isPrinting, setIsPrinting] = useState(false)
  const [lastTicket, setLastTicket] = useState<string | null>(null)
  const [selectedPoli, setSelectedPoli] = useState<string | null>(null)

  const handlePrintTicket = (poli: string, prefix: string) => {
    setSelectedPoli(poli)
    setIsPrinting(true)
    const ticketNo = `${prefix}-${Math.floor(Math.random() * 999).toString().padStart(3, '0')}`
    
    // Simulate printing delay
    setTimeout(() => {
      setIsPrinting(false)
      setLastTicket(ticketNo)
      toast.success(`Tiket ${ticketNo} berhasil dicetak!`)
      
      // Auto-clear after 10 seconds to return to home
      setTimeout(() => {
        setLastTicket(null)
        setSelectedPoli(null)
      }, 10000)
    }, 2000)
  }

  const polys = [
    { 
      name: "Poli Umum", 
      prefix: "A", 
      icon: <Activity className="h-16 w-16" />, 
      color: "from-blue-600 to-indigo-600", 
      lightColor: "bg-blue-50",
      shadow: "shadow-blue-500/30",
      textColor: "text-blue-600",
      desc: "Pemeriksaan kesehatan rutin & keluhan umum" 
    },
    { 
      name: "Poli Gigi", 
      prefix: "B", 
      icon: <Pill className="h-16 w-16" />, 
      color: "from-emerald-500 to-teal-600", 
      lightColor: "bg-emerald-50",
      shadow: "shadow-emerald-500/30",
      textColor: "text-emerald-600",
      desc: "Perawatan gigi, cabut, tambal & kontrol" 
    },
    { 
      name: "Poli KIA", 
      prefix: "C", 
      icon: <Baby className="h-16 w-16" />, 
      color: "from-rose-500 to-pink-600", 
      lightColor: "bg-rose-50",
      shadow: "shadow-rose-500/30",
      textColor: "text-rose-600",
      desc: "Kesehatan ibu & anak, vaksinasi & KB" 
    },
  ]

  return (
    <div className="h-screen bg-[#fcfdfe] text-slate-900 flex flex-col items-center justify-center p-8 relative overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute top-[-15%] right-[-10%] w-[60rem] h-[60rem] bg-blue-100/40 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-15%] left-[-10%] w-[50rem] h-[50rem] bg-rose-100/30 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-6xl w-full z-10 flex flex-col gap-16">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center space-y-6">
          <div className="inline-flex items-center gap-3 bg-white px-6 py-2 rounded-full shadow-lg shadow-slate-200/50 border border-slate-100">
            <div className="h-2.5 w-2.5 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-xs font-black uppercase tracking-[0.3em] text-slate-500">Sistem Antrean Mandiri</span>
          </div>
          <div className="space-y-3">
            <h1 className="text-7xl font-black tracking-tighter text-slate-900">
              Selamat Datang
            </h1>
            <p className="text-2xl text-slate-400 font-medium tracking-tight">
              Silakan pilih layanan untuk mengambil nomor antrean Anda
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {polys.map((p, i) => (
            <div key={i} className="relative group">
              <div className={`absolute -inset-2 bg-gradient-to-r ${p.color} rounded-[2.5rem] blur-2xl opacity-0 group-hover:opacity-20 transition duration-500`} />
              <Card 
                className="relative h-full border-slate-100 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.04)] transition-all duration-500 cursor-pointer overflow-hidden transform hover:-translate-y-4 hover:shadow-2xl active:scale-95 group rounded-[2.5rem]"
                onClick={() => handlePrintTicket(p.name, p.prefix)}
              >
                <CardContent className="p-12 flex flex-col items-center text-center gap-10">
                  <div className={`bg-gradient-to-br ${p.color} p-8 rounded-[2rem] text-white shadow-xl ${p.shadow} transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                    {p.icon}
                  </div>
                  <div className="space-y-4">
                    <h2 className={`text-4xl font-black tracking-tight text-slate-800 transition-all`}>
                      {p.name}
                    </h2>
                    <p className="text-slate-400 text-lg leading-relaxed font-medium px-4">
                      {p.desc}
                    </p>
                  </div>
                  <div className={`mt-4 w-full h-16 rounded-2xl ${p.lightColor} border border-transparent flex items-center justify-center gap-3 ${p.textColor} group-hover:border-current transition-all overflow-hidden relative`}>
                    <span className="font-extrabold text-lg tracking-wider uppercase">Pilih Layanan</span>
                    <ArrowRight className="h-5 w-5 transform group-hover:translate-x-2 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Footer Navigation / Info */}
        <div className="grid grid-cols-3 gap-8">
          <div className="bg-white shadow-sm border border-slate-100 p-6 rounded-[2rem] flex items-center gap-5">
            <div className="p-4 bg-blue-50 rounded-2xl">
              <Clock className="h-7 w-7 text-blue-600" />
            </div>
            <div>
              <p className="text-[11px] font-black uppercase tracking-widest text-slate-400">Waktu Server</p>
              <p className="text-xl font-bold text-slate-700">14:25 WIB</p>
            </div>
          </div>
          <div className="bg-white shadow-sm border border-slate-100 p-6 rounded-[2rem] flex items-center gap-5">
            <div className="p-4 bg-emerald-50 rounded-2xl">
              <ShieldCheck className="h-7 w-7 text-emerald-600" />
            </div>
            <div>
              <p className="text-[11px] font-black uppercase tracking-widest text-slate-400">Status Mesin</p>
              <p className="text-xl font-bold text-emerald-600 flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                Siap Mencetak
              </p>
            </div>
          </div>
          <div className="bg-white shadow-sm border border-slate-100 p-6 rounded-[2rem] flex items-center gap-5">
            <div className="p-4 bg-orange-50 rounded-2xl">
              <Info className="h-7 w-7 text-orange-600" />
            </div>
            <div>
              <p className="text-[11px] font-black uppercase tracking-widest text-slate-400">Pusat Bantuan</p>
              <p className="text-xl font-bold text-slate-700">Hubungi Staf</p>
            </div>
          </div>
        </div>
      </div>

      {/* Printing Animation Overlay */}
      {isPrinting && (
        <div className="fixed inset-0 bg-white/90 backdrop-blur-xl z-50 flex flex-col items-center justify-center gap-10 animate-in fade-in duration-500">
          <div className="relative">
            <div className="h-48 w-48 border-4 border-slate-50 rounded-full flex items-center justify-center bg-white shadow-2xl">
              <Printer className="h-24 w-24 text-slate-800 animate-bounce" />
            </div>
            <div className="absolute inset-0 border-t-4 border-blue-600 rounded-full animate-spin" />
          </div>
          <div className="text-center space-y-4">
            <h3 className="text-5xl font-black tracking-tighter text-slate-900">Mencetak Tiket...</h3>
            <p className="text-2xl text-slate-400 font-medium max-w-md mx-auto">
              Harap tunggu sebentar, nomor antrean Anda sedang diproses.
            </p>
          </div>
        </div>
      )}

      {/* Success Ticket Modal */}
      {lastTicket && !isPrinting && (
        <div className="fixed inset-0 bg-slate-900/10 backdrop-blur-md z-50 flex items-center justify-center p-8 animate-in fade-in zoom-in duration-500">
          <div className="relative w-full max-w-2xl">
             <Card className="relative border-none bg-white shadow-[0_50px_100px_rgba(0,0,0,0.15)] overflow-hidden rounded-[3.5rem]">
              <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-12 flex flex-col items-center gap-5 text-white">
                <div className="bg-white/20 p-5 rounded-full backdrop-blur-md">
                  <CheckCircle2 className="h-14 w-14" />
                </div>
                <h3 className="text-4xl font-black uppercase tracking-[0.2em]">Berhasil!</h3>
              </div>
              <CardContent className="p-20 flex flex-col items-center text-center gap-12">
                <div className="space-y-4">
                  <p className="text-slate-400 font-black uppercase tracking-[0.4em] text-sm">Nomor Antrean Anda</p>
                  <div className="relative inline-block">
                    <span className="text-[15rem] leading-none font-black text-slate-900 tracking-tighter tabular-nums">
                      {lastTicket}
                    </span>
                  </div>
                  <div className="flex items-center justify-center gap-3 text-emerald-600 bg-emerald-50 px-8 py-3 rounded-full font-bold text-xl uppercase tracking-wider">
                    <Printer className="h-6 w-6" /> Silakan Ambil Tiket
                  </div>
                </div>
                <p className="text-slate-400 text-xl font-medium max-w-sm leading-relaxed">
                  Terimakasih telah menunggu. Silakan menuju ruang tunggu utama.
                </p>
                <Button 
                  className="w-full h-20 text-2xl font-black rounded-3xl bg-slate-900 text-white hover:bg-slate-800 transition-all shadow-xl" 
                  onClick={() => {
                    setLastTicket(null)
                    setSelectedPoli(null)
                  }}
                >
                  TUTUP
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@200;300;400;500;600;700;800&display=swap');
        
        body {
          font-family: 'Plus Jakarta Sans', sans-serif;
          background-color: #fcfdfe;
        }
      `}</style>
    </div>
  )
}
