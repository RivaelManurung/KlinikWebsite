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
import { Badge } from "@/components/ui/badge"
import { 
  Search, 
  Plus, 
  Calendar, 
  Clock, 
  MoreHorizontal, 
  CheckCircle2, 
  XCircle,
  Filter,
  Download,
  Loader2,
  Trash2
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { toast } from "sonner"
import { addJanjiTemu, updateJanjiStatus, deleteJanjiTemu } from "./actions"

export default function JanjiTemuClient({ initialJanji, patients }: { initialJanji: any[], patients: any[] }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [isAdding, setIsAdding] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleStatusUpdate = async (id: string, status: string) => {
    try {
      await updateJanjiStatus(id, status)
      toast.success(`Status janji temu diperbarui menjadi ${status}`)
    } catch (error: any) {
      toast.error(`Gagal update status: ${error.message}`)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await deleteJanjiTemu(id)
      toast.success("Janji temu telah dihapus")
    } catch (error: any) {
      toast.error(`Gagal menghapus: ${error.message}`)
    }
  }

  const handleFormAction = async (formData: FormData) => {
    try {
      setIsAdding(true)
      await addJanjiTemu(formData)
      toast.success("Janji temu berhasil dijadwalkan")
      setIsDialogOpen(false)
    } catch (error: any) {
      toast.error(`Gagal menambah: ${error.message}`)
    } finally {
      setIsAdding(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Janji Temu Pasien</h1>
        <p className="text-muted-foreground">Kelola jadwal konsultasi dan antrean poli klinik.</p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Cari nama pasien atau dokter..." 
            className="pl-10" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" /> Filter Poli
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger render={
              <Button>
                <Plus className="h-4 w-4 mr-2" /> Buat Janji Baru
              </Button>
            } />
            <DialogContent className="sm:max-w-[425px]">
              <form action={handleFormAction}>
                <DialogHeader>
                  <DialogTitle>Jadwal Baru</DialogTitle>
                  <DialogDescription>
                    Pilih pasien dan tentukan waktu konsultasi.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="patient_id">Pilih Pasien</Label>
                    <Select name="patient_id" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih Pasien" />
                      </SelectTrigger>
                      <SelectContent>
                        {patients.map(p => (
                          <SelectItem key={p.id} value={p.id}>{p.nama_pasien}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="dokter_name">Dokter</Label>
                    <Input id="dokter_name" name="dokter_name" placeholder="Nama dokter..." required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="tanggal">Tanggal</Label>
                      <Input id="tanggal" name="tanggal" type="date" required />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="jam">Jam</Label>
                      <Input id="jam" name="jam" type="time" required />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="poli">Poliklinik</Label>
                    <Select name="poli" defaultValue="Umum">
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih Poli" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Umum">Poli Umum</SelectItem>
                        <SelectItem value="Gigi">Poli Gigi</SelectItem>
                        <SelectItem value="KIA">Poli KIA</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" disabled={isAdding}>
                    {isAdding ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Buat Jadwal"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-8">Waktu & Tanggal</TableHead>
              <TableHead>Nama Pasien</TableHead>
              <TableHead>Dokter & Poli</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right pr-8">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {initialJanji.filter(j => 
              j.pasien?.nama_pasien?.toLowerCase().includes(searchTerm.toLowerCase()) ||
              j.dokter_name.toLowerCase().includes(searchTerm.toLowerCase())
            ).map((j, i) => (
              <TableRow key={j.id}>
                <TableCell className="pl-8">
                  <div className="flex flex-col">
                    <span className="font-bold">{j.tanggal}</span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {j.jam} WIB
                    </span>
                  </div>
                </TableCell>
                <TableCell className="font-bold">{j.pasien?.nama_pasien}</TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium">{j.dokter_name}</span>
                    <span className="text-xs text-primary font-bold uppercase">Poli {j.poli}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge 
                    className={`border-none ${
                      j.status === "Selesai" ? "bg-emerald-500/10 text-emerald-600" : 
                      j.status === "Batal" ? "bg-rose-500/10 text-rose-600" : 
                      "bg-amber-500/10 text-amber-600"
                    }`}
                  >
                    {j.status}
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
                      <DropdownMenuLabel>Kelola Janji</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => handleStatusUpdate(j.id, 'Selesai')}>
                        <CheckCircle2 className="h-4 w-4 mr-2 text-emerald-500" /> Selesai
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleStatusUpdate(j.id, 'Batal')}>
                        <XCircle className="h-4 w-4 mr-2 text-rose-500" /> Batal
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(j.id)}>
                        <Trash2 className="h-4 w-4 mr-2" /> Hapus Jadwal
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
            {initialJanji.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                  Tidak ada jadwal janji temu.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
