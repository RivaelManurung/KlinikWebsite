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
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { 
  Plus, 
  Search, 
  MoreHorizontal, 
  Edit, 
  Trash2, 
  User, 
  Filter, 
  UserPlus,
  ArrowUpDown,
  Phone,
  Calendar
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

const initialPatients = [
  { id: "PX-001", name: "Budi Santoso", gender: "Laki-laki", age: 45, phone: "08123456789", lastVisit: "2023-10-20", category: "Umum" },
  { id: "PX-002", name: "Siti Aminah", gender: "Perempuan", age: 32, phone: "08234567890", lastVisit: "2023-10-21", category: "BPJS" },
  { id: "PX-003", name: "Rudi Hermawan", gender: "Laki-laki", age: 28, phone: "08345678901", lastVisit: "2023-10-18", category: "Umum" },
  { id: "PX-004", name: "Ani Wijaya", gender: "Perempuan", age: 54, phone: "08456789012", lastVisit: "2023-10-22", category: "Asuransi" },
  { id: "PX-005", name: "Gatot Subroto", gender: "Laki-laki", age: 61, phone: "08567890123", lastVisit: "2023-10-15", category: "BPJS" },
]

export default function PatientsPage() {
  const [patients, setPatients] = useState(initialPatients)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedPatient, setSelectedPatient] = useState<typeof initialPatients[0] | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  const handleDelete = (id: string, name: string) => {
    setPatients(patients.filter(p => p.id !== id))
    toast.error(`Data pasien ${name} telah dihapus dari sistem`)
  }

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success("Pasien baru berhasil didaftarkan")
  }

  const handleEdit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsEditDialogOpen(false)
    toast.success(`Data ${selectedPatient?.name} berhasil diperbarui`)
  }

  const openEditDialog = (patient: typeof initialPatients[0]) => {
    setSelectedPatient(patient)
    setIsEditDialogOpen(true)
  }

  return (
    <div className="space-y-6 pb-10 font-sans">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-800 uppercase">Database Pasien</h1>
          <p className="text-muted-foreground font-medium">Manajemen data riwayat dan registrasi pasien klinik.</p>
        </div>
        <Dialog>
          <DialogTrigger
            render={
              <Button className="flex items-center gap-2 bg-primary px-6 h-11 rounded-xl shadow-lg shadow-primary/20 hover:shadow-none transition-all">
                <UserPlus className="h-4 w-4" /> Registrasi Pasien Baru
              </Button>
            }
          />
          <DialogContent className="sm:max-w-[480px] rounded-[2rem] border-none shadow-2xl">
            <form onSubmit={handleAdd}>
              <DialogHeader>
                <DialogTitle className="text-2xl font-black tracking-tight uppercase">Data Pasien Baru</DialogTitle>
                <DialogDescription className="font-medium">
                  Lengkapi data diri pasien untuk rekam medis awal.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-6 py-6">
                <div className="grid gap-2">
                  <Label htmlFor="name" className="font-bold text-xs uppercase tracking-widest text-slate-500">Nama Lengkap</Label>
                  <Input id="name" placeholder="Sesuai KTP" className="h-12 rounded-xl bg-slate-50 border-slate-100 focus:bg-white" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="gender" className="font-bold text-xs uppercase tracking-widest text-slate-500">Jenis Kelamin</Label>
                    <Select>
                      <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-slate-100">
                        <SelectValue placeholder="Pilih" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="l">Laki-laki</SelectItem>
                        <SelectItem value="p">Perempuan</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="age" className="font-bold text-xs uppercase tracking-widest text-slate-500">Usia</Label>
                    <Input id="age" type="number" placeholder="thn" className="h-12 rounded-xl bg-slate-50 border-slate-100 focus:bg-white" required />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="phone" className="font-bold text-xs uppercase tracking-widest text-slate-500">No. WhatsApp/Telepon</Label>
                  <Input id="phone" placeholder="0812..." className="h-12 rounded-xl bg-slate-50 border-slate-100 focus:bg-white" required />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" className="w-full h-12 rounded-xl font-bold uppercase tracking-widest">Simpan Data Pasien</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Cari nama, ID pasien, atau nomor telepon..." 
            className="pl-12 h-12 rounded-xl border-none bg-slate-50 focus:bg-white transition-all shadow-none" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" className="h-12 rounded-xl px-6 gap-2 font-bold text-slate-600 border-slate-200">
          <Filter className="h-4 w-4" /> Filter
        </Button>
      </div>

      <div className="rounded-[2rem] border-none bg-white shadow-xl shadow-slate-200/40 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/50 hover:bg-slate-50/50">
              <TableHead className="w-[120px] font-black text-slate-500 uppercase text-[10px] tracking-widest pl-8">ID Pasien</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Identitas Pasien</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Detail Fisik</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Kontak</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Kategori</TableHead>
              <TableHead className="text-right font-black text-slate-500 uppercase text-[10px] tracking-widest pr-8">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {patients.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase())).map((patient) => (
              <TableRow key={patient.id} className="hover:bg-slate-50/50 transition-colors border-slate-50">
                <TableCell className="font-mono text-xs font-bold text-slate-400 pl-8">{patient.id}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-4 py-2">
                    <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-primary font-black text-xs border border-white shadow-sm">
                      {patient.name.charAt(0)}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-black text-slate-800 leading-none mb-1">{patient.name}</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> Kunjungan Terakhir: {patient.lastVisit}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold text-slate-600">{patient.gender}</span>
                    <span className="text-[10px] font-medium text-slate-400">{patient.age} Tahun</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                    <Phone className="h-3 w-3 text-emerald-500" />
                    {patient.phone}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge 
                    variant={patient.category === "BPJS" ? "secondary" : patient.category === "Asuransi" ? "outline" : "default"}
                    className="font-black text-[10px] uppercase tracking-widest"
                  >
                    {patient.category}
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
                    <DropdownMenuContent align="end" className="rounded-2xl border-slate-100 shadow-2xl p-2 w-48">
                      <DropdownMenuGroup>
                        <DropdownMenuLabel className="text-[10px] font-black uppercase text-slate-400 tracking-widest px-3 py-2">Data Pasien</DropdownMenuLabel>
                        <DropdownMenuItem className="flex items-center gap-3 rounded-xl py-2.5 px-3 focus:bg-slate-50">
                          <User className="h-4 w-4 text-slate-500" /> 
                          <span className="font-bold text-slate-700">Profil Medis</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          className="flex items-center gap-3 rounded-xl py-2.5 px-3 focus:bg-slate-50"
                          onClick={() => openEditDialog(patient)}
                        >
                          <Edit className="h-4 w-4 text-slate-500" /> 
                          <span className="font-bold text-slate-700">Edit Data</span>
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                      <DropdownMenuSeparator className="bg-slate-50 mx-2 my-2" />
                      <DropdownMenuItem 
                        className="flex items-center gap-3 text-destructive rounded-xl py-2.5 px-3 focus:bg-rose-50 focus:text-destructive"
                        onClick={() => handleDelete(patient.id, patient.name)}
                      >
                        <Trash2 className="h-4 w-4" /> 
                        <span className="font-black">Hapus Data</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Edit Patient Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[480px] rounded-[2rem] border-none shadow-2xl">
          {selectedPatient && (
            <form onSubmit={handleEdit}>
              <DialogHeader>
                <DialogTitle className="text-2xl font-black tracking-tight uppercase">Update Data Pasien</DialogTitle>
                <DialogDescription className="font-medium">
                  Perbarui informasi untuk {selectedPatient.name}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-6 py-6">
                <div className="grid gap-2">
                  <Label htmlFor="edit-name" className="font-bold text-xs uppercase tracking-widest text-slate-500">Nama Lengkap</Label>
                  <Input 
                    id="edit-name" 
                    defaultValue={selectedPatient.name} 
                    className="h-12 rounded-xl bg-slate-50 border-slate-100 focus:bg-white" 
                    required 
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Jenis Kelamin</Label>
                    <Select defaultValue={selectedPatient.gender === "Laki-laki" ? "l" : "p"}>
                      <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-slate-100">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="l">Laki-laki</SelectItem>
                        <SelectItem value="p">Perempuan</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="edit-age" className="font-bold text-xs uppercase tracking-widest text-slate-500">Usia</Label>
                    <Input 
                      id="edit-age" 
                      type="number" 
                      defaultValue={selectedPatient.age} 
                      className="h-12 rounded-xl bg-slate-50 border-slate-100 focus:bg-white" 
                      required 
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-phone" className="font-bold text-xs uppercase tracking-widest text-slate-500">No. WhatsApp/Telepon</Label>
                  <Input 
                    id="edit-phone" 
                    defaultValue={selectedPatient.phone} 
                    className="h-12 rounded-xl bg-slate-50 border-slate-100 focus:bg-white" 
                    required 
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" className="w-full h-12 rounded-xl font-bold uppercase tracking-widest">Update Data</Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
