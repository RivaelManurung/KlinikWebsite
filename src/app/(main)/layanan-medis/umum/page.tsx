"use client"

import { useState } from "react"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Stethoscope, 
  Plus, 
  UserPlus, 
  Activity, 
  Clock, 
  UserCheck, 
  MoreHorizontal, 
  ClipboardCheck,
  ChevronRight,
  AlertCircle
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu"
import { toast } from "sonner"

const initialQueue = [
  { no: "U-01", patient: "Budi Santoso", complaint: "Demam & Batuk berdahak (3 hari)", arrival: "08:30", status: "Sedang Diperiksa" },
  { no: "U-02", patient: "Rudi Hermawan", complaint: "Nyeri Lambung / Gastritis", arrival: "09:15", status: "Menunggu" },
  { no: "U-03", patient: "Hery Kurniawan", complaint: "Pusing & Vertigo", arrival: "09:45", status: "Menunggu" },
  { no: "U-04", patient: "Siti Aminah", complaint: "Kontrol Rutin Hipertensi", arrival: "10:00", status: "Menunggu" },
]

export default function PoliUmumPage() {
  const [queue, setQueue] = useState(initialQueue)

  const handleCall = (no: string) => {
    toast.success(`Memanggil antrean ${no} ke Ruang Poli Umum`)
  }

  return (
    <div className="space-y-6 pb-10 font-sans">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-6">
          <div className="h-14 w-14 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-200">
            <Stethoscope className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tight text-slate-800 uppercase">Poli Umum</h1>
            <p className="text-muted-foreground font-medium">Manajemen antrean, pemeriksaan fisik, dan konsultasi dokter umum.</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="h-11 rounded-xl px-6 font-bold text-slate-600 border-slate-200 gap-2">
            <UserPlus className="h-4 w-4" /> Pasien Walk-in
          </Button>
          <Button className="h-11 rounded-xl px-6 font-bold gap-2 bg-primary shadow-lg shadow-primary/20">
             Panggil Berikutnya <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="rounded-[2rem] border-none bg-blue-600 text-white shadow-xl shadow-blue-200">
          <CardHeader className="pb-2">
             <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70">Sekarang Diperiksa</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="text-5xl font-black tracking-tighter">U-01</div>
             <p className="text-lg font-bold mt-1">Budi Santoso</p>
             <div className="mt-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest bg-white/20 w-fit px-3 py-1 rounded-full">
                <Clock className="h-3 w-3" /> Durasi: 08:12
             </div>
          </CardContent>
        </Card>

        <Card className="rounded-[2rem] border-none bg-white shadow-xl shadow-slate-200/40">
          <CardHeader className="pb-2">
             <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Sisa Antrean</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="text-5xl font-black tracking-tighter text-slate-800">12 <span className="text-lg text-slate-400">Pasien</span></div>
             <div className="mt-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-amber-600 bg-amber-50 w-fit px-3 py-1 rounded-full">
                <AlertCircle className="h-3 w-3" /> Est. Tunggu: 45m
             </div>
          </CardContent>
        </Card>

        <Card className="rounded-[2rem] border-none bg-white shadow-xl shadow-slate-200/40">
          <CardHeader className="pb-2">
             <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Efisiensi Layanan</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="text-5xl font-black tracking-tighter text-slate-800">92 <span className="text-lg text-slate-400">%</span></div>
             <div className="mt-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 w-fit px-3 py-1 rounded-full">
                <UserCheck className="h-3 w-3" /> Terlayani: 24
             </div>
          </CardContent>
        </Card>
      </div>

      <div className="rounded-[2rem] border-none bg-white shadow-xl shadow-slate-200/40 overflow-hidden">
        <div className="p-8 border-b border-slate-50 bg-slate-50/50 flex items-center justify-between">
           <h3 className="font-black text-slate-800 uppercase text-xs tracking-widest flex items-center gap-3">
             <ClipboardCheck className="h-5 w-5 text-primary" /> Daftar Antrean Hari Ini
           </h3>
           <Badge variant="outline" className="rounded-full font-bold border-slate-200">Total 32 Pasien</Badge>
        </div>
        <Table>
          <TableHeader>
            <TableRow className="bg-transparent hover:bg-transparent">
              <TableHead className="w-[100px] font-black text-slate-500 uppercase text-[10px] tracking-widest pl-8">No. Urut</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Data Pasien</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Keluhan Utama</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Waktu Datang</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Status</TableHead>
              <TableHead className="text-right font-black text-slate-500 uppercase text-[10px] tracking-widest pr-8">Opsi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {queue.map((q, i) => (
              <TableRow key={i} className="hover:bg-slate-50/50 transition-colors border-slate-50">
                <TableCell className="font-black text-xl text-primary pl-8">{q.no}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-4 py-2">
                    <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-primary font-black text-xs border border-white shadow-sm">
                      {q.patient.charAt(0)}
                    </div>
                    <span className="font-black text-slate-800 leading-none">{q.patient}</span>
                  </div>
                </TableCell>
                <TableCell className="max-w-[200px]">
                  <span className="text-xs font-bold text-slate-600 line-clamp-1">{q.complaint}</span>
                </TableCell>
                <TableCell>
                   <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                      <Clock className="h-3 w-3" /> {q.arrival} WIB
                   </div>
                </TableCell>
                <TableCell>
                  <Badge 
                    className={`font-black text-[10px] uppercase tracking-widest px-3 py-1 ${q.status === "Sedang Diperiksa" ? "bg-primary text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-100 border-none"}`}
                  >
                    {q.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right pr-8">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <Button variant="ghost" className="h-9 w-9 p-0 rounded-full hover:bg-slate-100 transition-all">
                          <MoreHorizontal className="h-4 w-4 text-slate-400" />
                        </Button>
                      }
                    />
                    <DropdownMenuContent align="end" className="rounded-2xl border-slate-100 shadow-2xl p-2 w-52">
                      <DropdownMenuGroup>
                        <DropdownMenuLabel className="text-[10px] font-black uppercase text-slate-400 tracking-widest px-3 py-2">Kontrol Pasien</DropdownMenuLabel>
                        <DropdownMenuItem className="flex items-center gap-3 rounded-xl py-2.5 px-3 focus:bg-primary focus:text-white" onClick={() => handleCall(q.no)}>
                          <Activity className="h-4 w-4" /> 
                          <span className="font-bold">Panggil Sekarang</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="flex items-center gap-3 rounded-xl py-2.5 px-3 focus:bg-slate-50">
                          <ClipboardCheck className="h-4 w-4 text-slate-500" /> 
                          <span className="font-bold text-slate-700">Input Diagnosa</span>
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
