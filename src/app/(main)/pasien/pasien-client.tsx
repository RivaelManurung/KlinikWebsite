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
  MoreHorizontal, 
  User, 
  Edit, 
  Trash2,
  Filter,
  Download,
  Loader2
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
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
import { addPasien, deletePasien } from "./actions"

export default function PasienClient({ initialPasien }: { initialPasien: any[] }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [isDeleting, setIsDeleting] = useState<string | null>(null)
  const [isAdding, setIsAdding] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  
  // State untuk menangani nilai Select agar masuk ke FormData
  const [gender, setGender] = useState("")
  const [category, setCategory] = useState("Umum")

  const handleDelete = async (id: string, name: string) => {
    try {
      setIsDeleting(id)
      await deletePasien(id)
      toast.success(`Data pasien ${name} telah dihapus`)
    } catch (error: any) {
      toast.error(`Gagal menghapus: ${error.message}`)
    } finally {
      setIsDeleting(null)
    }
  }

  const handleFormAction = async (formData: FormData) => {
    try {
      setIsAdding(true)
      await addPasien(formData)
      toast.success("Pasien berhasil ditambahkan")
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
        <h1 className="text-3xl font-bold tracking-tight">Database Pasien</h1>
        <p className="text-muted-foreground">Kelola data demografis dan riwayat kunjungan pasien klinik.</p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Cari nama..." 
            className="pl-10" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" /> Filter
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" /> Export
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger render={
              <Button>
                <Plus className="h-4 w-4 mr-2" /> Pasien Baru
              </Button>
            } />
            <DialogContent className="sm:max-w-[425px]">
              <form action={handleFormAction}>
                <DialogHeader>
                  <DialogTitle>Tambah Pasien</DialogTitle>
                  <DialogDescription>
                    Masukkan data demografis pasien baru di bawah ini.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="nama_pasien">Nama Lengkap</Label>
                    <Input id="nama_pasien" name="nama_pasien" placeholder="Nama pasien..." required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="jenis_kelamin">Jenis Kelamin</Label>
                      <Select onValueChange={(val) => setGender(val as string)} required>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Laki-laki">Laki-laki</SelectItem>
                          <SelectItem value="Perempuan">Perempuan</SelectItem>
                        </SelectContent>
                      </Select>
                      <input type="hidden" name="jenis_kelamin" value={gender} />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="umur">Usia</Label>
                      <Input id="umur" name="umur" type="number" required />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="kontak">Nomor Telepon</Label>
                    <Input id="kontak" name="kontak" placeholder="08..." required />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="kategori">Kategori</Label>
                    <Select onValueChange={(val) => setCategory(val as string)} defaultValue="Umum">
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih Kategori" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Umum">Umum</SelectItem>
                        <SelectItem value="BPJS">BPJS</SelectItem>
                        <SelectItem value="Asuransi">Asuransi</SelectItem>
                      </SelectContent>
                    </Select>
                    <input type="hidden" name="kategori" value={category} />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" disabled={isAdding}>
                    {isAdding ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Simpan Pasien"}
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
              <TableHead className="pl-8">ID Pasien</TableHead>
              <TableHead>Nama Pasien</TableHead>
              <TableHead>Kunjungan Terakhir</TableHead>
              <TableHead>Jenis Kelamin</TableHead>
              <TableHead>Umur</TableHead>
              <TableHead>Kontak</TableHead>
              <TableHead>Kategori</TableHead>
              <TableHead className="text-right pr-8">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {initialPasien.filter(p => p.nama_pasien.toLowerCase().includes(searchTerm.toLowerCase())).map((patient) => (
              <TableRow key={patient.id} className={isDeleting === patient.id ? "opacity-50 pointer-events-none" : ""}>
                <TableCell className="font-medium text-xs text-muted-foreground pl-8">
                  {patient.id.substring(0, 8)}...
                </TableCell>
                <TableCell className="font-bold">{patient.nama_pasien}</TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  {patient.kunjungan_terakhir ? new Date(patient.kunjungan_terakhir).toLocaleDateString('id-ID') : '-'}
                </TableCell>
                <TableCell>{patient.jenis_kelamin}</TableCell>
                <TableCell>{patient.umur} Thn</TableCell>
                <TableCell>{patient.kontak}</TableCell>
                <TableCell>
                  <Badge variant={patient.kategori === "BPJS" ? "secondary" : patient.kategori === "Asuransi" ? "outline" : "default"}>
                    {patient.kategori}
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
                      <DropdownMenuLabel>Aksi</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <User className="h-4 w-4 mr-2" /> Lihat Profil
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="h-4 w-4 mr-2" /> Edit Data
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem 
                        className="text-destructive focus:text-destructive"
                        onClick={() => handleDelete(patient.id, patient.nama_pasien)}
                      >
                        <Trash2 className="h-4 w-4 mr-2" /> {isDeleting === patient.id ? "Menghapus..." : "Hapus"}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
            {initialPasien.length === 0 && (
              <TableRow>
                <TableCell colSpan={8} className="h-24 text-center text-muted-foreground">
                  Tidak ada data pasien.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
