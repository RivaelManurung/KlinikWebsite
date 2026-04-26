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
  Stethoscope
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
  { no: "U-01", patient: "Budi Santoso", complaint: "Demam & Batuk berdahak (3 hari)", arrival: "08:30", status: "Sedang Diperiksa" },
  { no: "U-02", patient: "Rudi Hermawan", complaint: "Nyeri Lambung / Gastritis", arrival: "09:15", status: "Menunggu" },
  { no: "U-03", patient: "Hery Kurniawan", complaint: "Pusing & Vertigo", arrival: "09:45", status: "Menunggu" },
  { no: "U-04", patient: "Siti Aminah", complaint: "Kontrol Rutin Hipertensi", arrival: "10:00", status: "Menunggu" },
]

export default function PoliUmumPage() {
  const [queue] = useState(initialQueue)

  const handleCall = (no: string) => {
    toast.success(`Memanggil antrean ${no} ke Ruang Poli Umum`)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
            <Stethoscope className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Poli Umum</h1>
            <p className="text-muted-foreground">Manajemen antrean, pemeriksaan fisik, dan konsultasi dokter umum.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <UserPlus className="h-4 w-4 mr-2" /> Pasien Walk-in
          </Button>
          <Button onClick={() => handleCall("U-02")}>
            Panggil Berikutnya <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-primary text-primary-foreground border-none shadow-lg shadow-primary/20">
          <CardHeader className="pb-2">
             <CardTitle className="text-xs font-bold uppercase opacity-80">Sekarang Diperiksa</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="text-4xl font-bold">U-01</div>
             <p className="font-medium mt-1">Budi Santoso</p>
             <div className="mt-3 flex items-center gap-2 text-xs font-bold bg-white/20 w-fit px-2 py-1 rounded-md">
                <Clock className="h-3 w-3" /> Durasi: 08:12
             </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
             <CardTitle className="text-xs font-bold uppercase text-muted-foreground">Sisa Antrean</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="text-4xl font-bold">12 <span className="text-sm font-medium text-muted-foreground">Pasien</span></div>
             <div className="mt-3 flex items-center gap-2 text-xs font-bold text-amber-600 bg-amber-500/10 w-fit px-2 py-1 rounded-md">
                <AlertCircle className="h-3 w-3" /> Est. Tunggu: 45m
             </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
             <CardTitle className="text-xs font-bold uppercase text-muted-foreground">Efisiensi Layanan</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="text-4xl font-bold">92 <span className="text-sm font-medium text-muted-foreground">%</span></div>
             <div className="mt-3 flex items-center gap-2 text-xs font-bold text-emerald-600 bg-emerald-500/10 w-fit px-2 py-1 rounded-md">
                <UserCheck className="h-3 w-3" /> Terlayani: 24
             </div>
          </CardContent>
        </Card>
      </div>

      <div className="rounded-md border bg-card">
        <div className="px-8 py-4 border-b flex items-center justify-between">
           <h3 className="font-bold text-sm flex items-center gap-2">
             <ClipboardCheck className="h-4 w-4 text-primary" /> Daftar Antrean Hari Ini
           </h3>
           <Badge variant="outline" className="font-bold">Total 32 Pasien</Badge>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px] pl-8">No. Urut</TableHead>
              <TableHead>Data Pasien</TableHead>
              <TableHead>Keluhan Utama</TableHead>
              <TableHead>Waktu Datang</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right pr-8">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {queue.map((q, i) => (
              <TableRow key={i}>
                <TableCell className="font-bold text-xl text-primary pl-8">{q.no}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-primary font-bold text-xs border border-background shadow-sm">
                      {q.patient.charAt(0)}
                    </div>
                    <span className="font-bold text-foreground">{q.patient}</span>
                  </div>
                </TableCell>
                <TableCell className="max-w-[200px]">
                  <span className="text-xs font-medium text-muted-foreground line-clamp-1">{q.complaint}</span>
                </TableCell>
                <TableCell>
                   <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
                      <Clock className="h-3 w-3" /> {q.arrival} WIB
                   </div>
                </TableCell>
                <TableCell>
                  <Badge 
                    className={`border-none ${
                      q.status === "Sedang Diperiksa" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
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
                      <DropdownMenuLabel>Kontrol Pasien</DropdownMenuLabel>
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
