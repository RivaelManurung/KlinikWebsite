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
  DropdownMenuGroup,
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
  const [queue] = useState(initialQueue)

  const handleCall = (no: string) => {
    toast.success(`Memanggil antrean ${no} ke Ruang Poli Gigi`)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 border border-emerald-500/20">
            <Sparkles className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Poli Gigi</h1>
            <p className="text-muted-foreground">Layanan kesehatan gigi, mulut, dan tindakan bedah minor gigi.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <UserPlus className="h-4 w-4 mr-2" /> Pasien Walk-in
          </Button>
          <Button className="bg-emerald-600 hover:bg-emerald-700" onClick={() => handleCall("G-03")}>
            Panggil Berikutnya <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-emerald-600 text-white border-none shadow-lg shadow-emerald-200">
          <CardHeader className="pb-2">
             <CardTitle className="text-xs font-bold uppercase opacity-80">Sekarang Diperiksa</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="text-4xl font-bold">G-02</div>
             <p className="font-medium mt-1">Deni Ramadhan</p>
             <div className="mt-3 flex items-center gap-2 text-xs font-bold bg-white/20 w-fit px-2 py-1 rounded-md">
                <Clock className="h-3 w-3" /> Durasi: 12:45
             </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
             <CardTitle className="text-xs font-bold uppercase text-muted-foreground">Antrean Berikutnya</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="text-4xl font-bold">G-03</div>
             <div className="mt-3 flex items-center gap-2 text-xs font-bold text-emerald-600 bg-emerald-500/10 w-fit px-2 py-1 rounded-md">
                <AlertCircle className="h-3 w-3" /> Siap Dipanggil
             </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
             <CardTitle className="text-xs font-bold uppercase text-muted-foreground">Total Pasien Gigi</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="text-4xl font-bold">18 <span className="text-sm font-medium text-muted-foreground">Pasien</span></div>
             <div className="mt-3 flex items-center gap-2 text-xs font-bold text-emerald-600 bg-emerald-500/10 w-fit px-2 py-1 rounded-md">
                <UserCheck className="h-3 w-3" /> Selesai: 15
             </div>
          </CardContent>
        </Card>
      </div>

      <div className="rounded-md border bg-card">
        <div className="px-8 py-4 border-b flex items-center justify-between">
           <h3 className="font-bold text-sm flex items-center gap-2">
             <ClipboardCheck className="h-4 w-4 text-emerald-600" /> Antrean Tindakan Gigi
           </h3>
           <Badge variant="outline" className="font-bold">Total 3 Pasien</Badge>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px] pl-8">No. Urut</TableHead>
              <TableHead>Data Pasien</TableHead>
              <TableHead>Tindakan Medis</TableHead>
              <TableHead>Waktu Datang</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right pr-8">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {queue.map((q, i) => (
              <TableRow key={i}>
                <TableCell className="font-bold text-xl text-emerald-600 pl-8">{q.no}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-emerald-600 font-bold text-xs border border-background shadow-sm">
                      {q.patient.charAt(0)}
                    </div>
                    <span className="font-bold text-foreground">{q.patient}</span>
                  </div>
                </TableCell>
                <TableCell className="max-w-[200px]">
                  <span className="text-xs font-medium text-muted-foreground line-clamp-1">{q.treatment}</span>
                </TableCell>
                <TableCell>
                   <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
                      <Clock className="h-3 w-3" /> {q.arrival} WIB
                   </div>
                </TableCell>
                <TableCell>
                  <Badge 
                    className={`border-none ${
                      q.status === "Sedang Diperiksa" ? "bg-emerald-500/20 text-emerald-600 hover:bg-emerald-500/30" : 
                      q.status === "Selesai" ? "bg-muted text-muted-foreground" : 
                      "bg-muted text-muted-foreground"
                    }`}
                  >
                    {q.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right pr-8">
                  <DropdownMenu>
                    <DropdownMenuTrigger render={
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    } />
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Kontrol Tindakan</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => handleCall(q.no)}>
                        <Activity className="h-4 w-4 mr-2" /> Panggil Sekarang
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <ClipboardCheck className="h-4 w-4 mr-2" /> Input Diagnosa
                      </DropdownMenuItem>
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
