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
  FileText, 
  Stethoscope, 
  Calendar, 
  MoreHorizontal, 
  Printer, 
  ExternalLink,
  Filter,
  Download,
  Trash2,
  Loader2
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
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { toast } from "sonner"
import { addRekamMedis, deleteRekamMedis } from "./actions"

export default function RekamMedisClient({ initialRecords, patients }: { initialRecords: any[], patients: any[] }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [isAdding, setIsAdding] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleFormAction = async (formData: FormData) => {
    try {
      setIsAdding(true)
      await addRekamMedis(formData)
      toast.success("Rekam medis berhasil disimpan")
      setIsDialogOpen(false)
    } catch (error: any) {
      toast.error(`Gagal menyimpan: ${error.message}`)
    } finally {
      setIsAdding(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await deleteRekamMedis(id)
      toast.success("Rekam medis telah dihapus")
    } catch (error: any) {
      toast.error(`Gagal menghapus: ${error.message}`)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">E-Medical Record</h1>
        <p className="text-muted-foreground">Arsip digital rekam medis dan riwayat klinis pasien.</p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Cari pasien atau diagnosa..." 
            className="pl-10" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" /> Filter Periode
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" /> Export
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger render={
              <Button>
                <Plus className="h-4 w-4 mr-2" /> Rekam Medis Baru
              </Button>
            } />
            <DialogContent className="sm:max-w-[500px]">
              <form action={handleFormAction}>
                <DialogHeader>
                  <DialogTitle>Input Rekam Medis</DialogTitle>
                  <DialogDescription>
                    Catat hasil pemeriksaan pasien terbaru.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="patient_id">Pasien</Label>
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
                    <Label htmlFor="dokter_name">Dokter Pemeriksa</Label>
                    <Input id="dokter_name" name="dokter_name" placeholder="Nama dokter..." required />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="keluhan">Keluhan Utama</Label>
                    <Textarea id="keluhan" name="keluhan" placeholder="Keluhan pasien..." required />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="diagnosa">Diagnosa</Label>
                    <Input id="diagnosa" name="diagnosa" placeholder="Diagnosa medis..." required />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="terapi">Terapi / Obat</Label>
                    <Textarea id="terapi" name="terapi" placeholder="Terapi atau resep obat..." required />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" disabled={isAdding}>
                    {isAdding ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Simpan Rekam Medis"}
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
              <TableHead className="w-[120px] pl-8">ID RM</TableHead>
              <TableHead>Waktu Kunjungan</TableHead>
              <TableHead>Nama Pasien</TableHead>
              <TableHead>Keluhan & Diagnosa</TableHead>
              <TableHead>Dokter</TableHead>
              <TableHead className="text-right pr-8">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {initialRecords.filter(r => 
              r.pasien?.nama_pasien?.toLowerCase().includes(searchTerm.toLowerCase()) ||
              r.diagnosa.toLowerCase().includes(searchTerm.toLowerCase())
            ).map((record) => (
              <TableRow key={record.id}>
                <TableCell className="font-medium text-xs text-muted-foreground pl-8">
                  {record.id.substring(0, 8)}...
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-bold">{new Date(record.tanggal).toLocaleDateString('id-ID')}</span>
                    <span className="text-[10px] text-muted-foreground">{new Date(record.tanggal).toLocaleTimeString('id-ID')}</span>
                  </div>
                </TableCell>
                <TableCell className="font-bold">{record.pasien?.nama_pasien}</TableCell>
                <TableCell>
                  <div className="flex flex-col max-w-[250px]">
                    <span className="text-sm font-bold truncate">{record.diagnosa}</span>
                    <span className="text-xs text-muted-foreground truncate italic">{record.keluhan}</span>
                  </div>
                </TableCell>
                <TableCell>
                   <Badge variant="secondary" className="font-medium">{record.dokter_name}</Badge>
                </TableCell>
                <TableCell className="text-right pr-8">
                  <DropdownMenu>
                    <DropdownMenuTrigger render={
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    } />
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Detail Rekam</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <ExternalLink className="h-4 w-4 mr-2" /> Lihat Lengkap
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Printer className="h-4 w-4 mr-2" /> Cetak Ringkasan
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(record.id)}>
                        <Trash2 className="h-4 w-4 mr-2" /> Hapus
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
            {initialRecords.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                  Tidak ada data rekam medis.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
