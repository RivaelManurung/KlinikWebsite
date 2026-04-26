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
  Plus, 
  UserPlus, 
  Activity, 
  Clock, 
  UserCheck, 
  MoreHorizontal, 
  ClipboardCheck,
  ChevronRight,
  AlertCircle,
  Sparkles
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
  { no: "G-01", patient: "Siti Aminah", treatment: "Cabut Gigi Bungsu", arrival: "09:00", status: "Selesai" },
  { no: "G-02", patient: "Deni Ramadhan", treatment: "Scaling & Pembersihan Karang", arrival: "10:00", status: "Sedang Diperiksa" },
  { no: "G-03", patient: "Lina Marlina", treatment: "Tambal Gigi Komposit", arrival: "10:30", status: "Menunggu" },
]

export default function PoliGigiPage() {
  const [queue, setQueue] = useState(initialQueue)

  const handleCall = (no: string) => {
    toast.success(`Memanggil antrean ${no} ke Ruang Poli Gigi`)
  }

  return (
    <div className="space-y-6 pb-10 font-sans">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-6">
          <div className="h-14 w-14 rounded-2xl bg-emerald-600 flex items-center justify-center text-white shadow-lg shadow-emerald-200">
            <Sparkles className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tight text-slate-800 uppercase">Poli Gigi</h1>
            <p className="text-muted-foreground font-medium">Layanan kesehatan gigi, mulut, dan tindakan bedah minor gigi.</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="h-11 rounded-xl px-6 font-bold text-slate-600 border-slate-200 gap-2">
            <UserPlus className="h-4 w-4" /> Pasien Walk-in
          </Button>
          <Button className="h-11 rounded-xl px-6 font-bold gap-2 bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-200">
             Panggil Berikutnya <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="rounded-[2rem] border-none bg-emerald-600 text-white shadow-xl shadow-emerald-200">
          <CardHeader className="pb-2">
             <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70">Sekarang Diperiksa</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="text-5xl font-black tracking-tighter">G-02</div>
             <p className="text-lg font-bold mt-1">Deni Ramadhan</p>
             <div className="mt-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest bg-white/20 w-fit px-3 py-1 rounded-full">
                <Clock className="h-3 w-3" /> Durasi: 12:45
             </div>
          </CardContent>
        </Card>

        <Card className="rounded-[2rem] border-none bg-white shadow-xl shadow-slate-200/40">
          <CardHeader className="pb-2">
             <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Antrean Berikutnya</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="text-5xl font-black tracking-tighter text-slate-800">G-03</div>
             <div className="mt-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 w-fit px-3 py-1 rounded-full">
                <AlertCircle className="h-3 w-3" /> Siap Dipanggil
             </div>
          </CardContent>
        </Card>

        <Card className="rounded-[2rem] border-none bg-white shadow-xl shadow-slate-200/40">
          <CardHeader className="pb-2">
             <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Total Pasien Gigi</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="text-5xl font-black tracking-tighter text-slate-800">18 <span className="text-lg text-slate-400">Pasien</span></div>
             <div className="mt-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 w-fit px-3 py-1 rounded-full">
                <UserCheck className="h-3 w-3" /> Selesai: 15
             </div>
          </CardContent>
        </Card>
      </div>

      <div className="rounded-[2rem] border-none bg-white shadow-xl shadow-slate-200/40 overflow-hidden">
        <div className="p-8 border-b border-slate-50 bg-slate-50/50 flex items-center justify-between">
           <h3 className="font-black text-slate-800 uppercase text-xs tracking-widest flex items-center gap-3">
             <ClipboardCheck className="h-5 w-5 text-emerald-600" /> Antrean Tindakan Gigi
           </h3>
           <Badge variant="outline" className="rounded-full font-bold border-slate-200">Total 3 Pasien</Badge>
        </div>
        <Table>
          <TableHeader>
            <TableRow className="bg-transparent hover:bg-transparent">
              <TableHead className="w-[100px] font-black text-slate-500 uppercase text-[10px] tracking-widest pl-8">No. Urut</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Data Pasien</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Tindakan Medis</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Waktu Datang</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Status</TableHead>
              <TableHead className="text-right font-black text-slate-500 uppercase text-[10px] tracking-widest pr-8">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {queue.map((q, i) => (
              <TableRow key={i} className="hover:bg-slate-50/50 transition-colors border-slate-50">
                <TableCell className="font-black text-xl text-emerald-600 pl-8">{q.no}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-4 py-2">
                    <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-emerald-600 font-black text-xs border border-white shadow-sm">
                      {q.patient.charAt(0)}
                    </div>
                    <span className="font-black text-slate-800 leading-none">{q.patient}</span>
                  </div>
                </TableCell>
                <TableCell className="max-w-[200px]">
                  <span className="text-xs font-bold text-slate-600 line-clamp-1">{q.treatment}</span>
                </TableCell>
                <TableCell>
                   <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                      <Clock className="h-3 w-3" /> {q.arrival} WIB
                   </div>
                </TableCell>
                <TableCell>
                  <Badge 
                    className={`font-black text-[10px] uppercase tracking-widest px-3 py-1 ${q.status === "Sedang Diperiksa" ? "bg-emerald-600 text-white" : q.status === "Selesai" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-100 border-none"}`}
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
                        <DropdownMenuLabel className="text-[10px] font-black uppercase text-slate-400 tracking-widest px-3 py-2">Kontrol Tindakan</DropdownMenuLabel>
                        <DropdownMenuItem className="flex items-center gap-3 rounded-xl py-2.5 px-3 focus:bg-emerald-600 focus:text-white" onClick={() => handleCall(q.no)}>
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
