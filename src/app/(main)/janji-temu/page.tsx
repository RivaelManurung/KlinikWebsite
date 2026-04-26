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
import { Input } from "@/components/ui/input"
import { 
  Plus, 
  Search, 
  Calendar, 
  Edit, 
  Trash2, 
  MoreHorizontal, 
  User, 
  Clock, 
  Stethoscope,
  CheckCircle2,
  AlertCircle,
  XCircle,
  CalendarCheck
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { toast } from "sonner"

const initialAppointments = [
  { id: "APT-001", patient: "Budi Santoso", date: "2023-10-25", time: "09:00", doctor: "dr. Andi", poli: "Umum", status: "Terkonfirmasi" },
  { id: "APT-002", patient: "Siti Aminah", date: "2023-10-25", time: "10:30", doctor: "drg. Maya", poli: "Gigi", status: "Menunggu" },
  { id: "APT-003", patient: "Rudi Hermawan", date: "2023-10-26", time: "08:00", doctor: "dr. Andi", poli: "Umum", status: "Selesai" },
  { id: "APT-004", patient: "Ani Wijaya", date: "2023-10-26", time: "11:00", doctor: "dr. Sarah", poli: "KIA", status: "Batal" },
]

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState(initialAppointments)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedAppointment, setSelectedAppointment] = useState<typeof initialAppointments[0] | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  const handleDelete = (id: string, name: string) => {
    setAppointments(appointments.filter(a => a.id !== id))
    toast.error(`Janji temu ${name} telah dibatalkan`)
  }

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success("Janji temu baru berhasil dijadwalkan")
  }

  const handleEdit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsEditDialogOpen(false)
    toast.success("Jadwal janji temu berhasil diperbarui")
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Terkonfirmasi": 
        return <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-none font-black text-[10px] uppercase tracking-widest px-3 py-1"><CheckCircle2 className="h-3 w-3 mr-1" /> {status}</Badge>
      case "Selesai": 
        return <Badge variant="secondary" className="font-black text-[10px] uppercase tracking-widest px-3 py-1">{status}</Badge>
      case "Menunggu": 
        return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 border-none font-black text-[10px] uppercase tracking-widest px-3 py-1"><AlertCircle className="h-3 w-3 mr-1" /> {status}</Badge>
      case "Batal": 
        return <Badge className="bg-rose-100 text-rose-700 hover:bg-rose-100 border-none font-black text-[10px] uppercase tracking-widest px-3 py-1"><XCircle className="h-3 w-3 mr-1" /> {status}</Badge>
      default: 
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <div className="space-y-6 pb-10 font-sans">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-800 uppercase">Jadwal Janji Temu</h1>
          <p className="text-muted-foreground font-medium">Atur pertemuan pasien dengan dokter spesialis kami.</p>
        </div>
        <Dialog>
          <DialogTrigger
            render={
              <Button className="flex items-center gap-2 bg-primary px-6 h-11 rounded-xl shadow-lg shadow-primary/20 hover:shadow-none transition-all">
                <CalendarCheck className="h-4 w-4" /> Buat Janji Baru
              </Button>
            }
          />
          <DialogContent className="sm:max-w-[480px] rounded-[2rem] border-none shadow-2xl">
            <form onSubmit={handleAdd}>
              <DialogHeader>
                <DialogTitle className="text-2xl font-black tracking-tight uppercase">Booking Jadwal</DialogTitle>
                <DialogDescription className="font-medium">
                  Atur waktu kunjungan pasien ke poliklinik.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-6 py-6">
                <div className="grid gap-2">
                  <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Pilih Pasien</Label>
                  <Select>
                    <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-slate-100">
                      <SelectValue placeholder="Cari Pasien..." />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      <SelectItem value="px1">Budi Santoso</SelectItem>
                      <SelectItem value="px2">Siti Aminah</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Tanggal</Label>
                    <Input type="date" className="h-12 rounded-xl bg-slate-50 border-slate-100" required />
                  </div>
                  <div className="grid gap-2">
                    <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Jam</Label>
                    <Input type="time" className="h-12 rounded-xl bg-slate-50 border-slate-100" required />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Layanan & Dokter</Label>
                  <Select>
                    <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-slate-100">
                      <SelectValue placeholder="Pilih Poli / Dokter" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      <SelectItem value="umum">Poli Umum - dr. Andi</SelectItem>
                      <SelectItem value="gigi">Poli Gigi - drg. Maya</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" className="w-full h-12 rounded-xl font-bold uppercase tracking-widest">Konfirmasi Booking</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Cari pasien, dokter, atau status janji..." 
            className="pl-12 h-12 rounded-xl border-none bg-slate-50 focus:bg-white transition-all shadow-none" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="rounded-[2rem] border-none bg-white shadow-xl shadow-slate-200/40 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/50 hover:bg-slate-50/50">
              <TableHead className="w-[120px] font-black text-slate-500 uppercase text-[10px] tracking-widest pl-8">ID Janji</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Data Pasien</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Waktu & Jadwal</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Dokter & Poli</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Status</TableHead>
              <TableHead className="text-right font-black text-slate-500 uppercase text-[10px] tracking-widest pr-8">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {appointments.filter(a => 
              a.patient.toLowerCase().includes(searchTerm.toLowerCase()) || 
              a.id.toLowerCase().includes(searchTerm.toLowerCase())
            ).map((apt) => (
              <TableRow key={apt.id} className="hover:bg-slate-50/50 transition-colors border-slate-50">
                <TableCell className="font-mono text-xs font-bold text-slate-400 pl-8">{apt.id}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-4 py-2">
                    <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-primary font-black text-xs border border-white shadow-sm">
                      {apt.patient.charAt(0)}
                    </div>
                    <span className="font-black text-slate-800 leading-none">{apt.patient}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                      <Calendar className="h-3 w-3 text-primary" /> {apt.date}
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      <Clock className="h-3 w-3" /> {apt.time} WIB
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                      <Stethoscope className="h-3 w-3 text-slate-400" /> {apt.doctor}
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-5">{apt.poli}</span>
                  </div>
                </TableCell>
                <TableCell>
                  {getStatusBadge(apt.status)}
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
                        <DropdownMenuLabel className="text-[10px] font-black uppercase text-slate-400 tracking-widest px-3 py-2">Kelola Jadwal</DropdownMenuLabel>
                        <DropdownMenuItem className="flex items-center gap-3 rounded-xl py-2.5 px-3 focus:bg-slate-50">
                          <CalendarCheck className="h-4 w-4 text-slate-500" /> 
                          <span className="font-bold text-slate-700">Reschedule</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          className="flex items-center gap-3 rounded-xl py-2.5 px-3 focus:bg-slate-50"
                          onClick={() => {
                            setSelectedAppointment(apt)
                            setIsEditDialogOpen(true)
                          }}
                        >
                          <Edit className="h-4 w-4 text-slate-500" /> 
                          <span className="font-bold text-slate-700">Edit Detail</span>
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                      <DropdownMenuSeparator className="bg-slate-50 mx-2 my-2" />
                      <DropdownMenuItem 
                        className="flex items-center gap-3 text-destructive rounded-xl py-2.5 px-3 focus:bg-rose-50 focus:text-destructive"
                        onClick={() => handleDelete(apt.id, apt.patient)}
                      >
                        <Trash2 className="h-4 w-4" /> 
                        <span className="font-black">Batalkan Janji</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Edit Appointment Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[480px] rounded-[2rem] border-none shadow-2xl">
          {selectedAppointment && (
            <form onSubmit={handleEdit}>
              <DialogHeader>
                <DialogTitle className="text-2xl font-black tracking-tight uppercase">Update Jadwal</DialogTitle>
                <DialogDescription className="font-medium">
                  Perbarui janji temu untuk {selectedAppointment.patient}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-6 py-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Tanggal</Label>
                    <Input type="date" defaultValue={selectedAppointment.date} className="h-12 rounded-xl bg-slate-50 border-slate-100" required />
                  </div>
                  <div className="grid gap-2">
                    <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Jam</Label>
                    <Input type="time" defaultValue={selectedAppointment.time} className="h-12 rounded-xl bg-slate-50 border-slate-100" required />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Status Kunjungan</Label>
                  <Select defaultValue={selectedAppointment.status}>
                    <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-slate-100">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      <SelectItem value="Terkonfirmasi">Terkonfirmasi</SelectItem>
                      <SelectItem value="Menunggu">Menunggu</SelectItem>
                      <SelectItem value="Selesai">Selesai</SelectItem>
                      <SelectItem value="Batal">Batal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" className="w-full h-12 rounded-xl font-bold uppercase tracking-widest">Update Jadwal</Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
