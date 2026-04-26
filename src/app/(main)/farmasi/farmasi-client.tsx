"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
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
  Edit, 
  Trash2,
  Filter,
  Download,
  Pill,
  Package,
  ArrowUpDown,
  History,
  AlertTriangle,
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
import { formatNumber } from "@/lib/utils"
import { addObat, deleteObat } from "./actions"

export default function FarmasiClient({ initialObat }: { initialObat: any[] }) {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [isAdding, setIsAdding] = useState(false)
  const [isDeleting, setIsDeleting] = useState<string | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleDelete = async (id: string, name: string) => {
    try {
      setIsDeleting(id)
      await deleteObat(id)
      toast.success(`Obat ${name} telah dihapus`)
    } catch (error: any) {
      toast.error(`Gagal menghapus: ${error.message}`)
    } finally {
      setIsDeleting(null)
    }
  }

  const handleFormAction = async (formData: FormData) => {
    try {
      setIsAdding(true)
      await addObat(formData)
      toast.success("Obat berhasil ditambahkan")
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
        <h1 className="text-3xl font-bold tracking-tight">Farmasi & Inventaris</h1>
        <p className="text-muted-foreground">Kelola persediaan obat, alat kesehatan, dan logistik medik.</p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Cari obat..." 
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
                <Plus className="h-4 w-4 mr-2" /> Tambah Item
              </Button>
            } />
            <DialogContent className="sm:max-w-[480px]">
              <form action={handleFormAction}>
                <DialogHeader>
                  <DialogTitle>Input Item Baru</DialogTitle>
                  <DialogDescription>
                    Masukkan data obat atau alkes ke dalam database.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="nama_obat">Nama Produk</Label>
                    <Input id="nama_obat" name="nama_obat" placeholder="Contoh: Amoxicillin 500mg" required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="kategori">Kategori</Label>
                      <Select name="kategori" defaultValue="Umum">
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Analgesik">Analgesik</SelectItem>
                          <SelectItem value="Antibiotik">Antibiotik</SelectItem>
                          <SelectItem value="Antihistamin">Antihistamin</SelectItem>
                          <SelectItem value="Antiseptik">Antiseptik</SelectItem>
                          <SelectItem value="Umum">Umum</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="satuan">Satuan</Label>
                      <Input id="satuan" name="satuan" placeholder="Tablet/Box/Botol" required />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="stok">Stok Awal</Label>
                      <Input id="stok" name="stok" type="number" required />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="harga_jual">Harga Satuan (Rp)</Label>
                      <Input id="harga_jual" name="harga_jual" type="number" required />
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" disabled={isAdding}>
                    {isAdding ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Daftarkan Produk"}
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
              <TableHead className="w-[120px] pl-8">Item ID</TableHead>
              <TableHead>Detail Produk</TableHead>
              <TableHead>Kategori</TableHead>
              <TableHead className="text-right">Stok</TableHead>
              <TableHead className="text-right">Harga Jual</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right pr-8">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {initialObat.filter(s => 
              s.nama_obat.toLowerCase().includes(searchTerm.toLowerCase())
            ).map((item) => (
              <TableRow 
                key={item.id} 
                className={isDeleting === item.id ? "opacity-50 pointer-events-none" : "cursor-pointer"}
                onClick={() => router.push(`/farmasi/${item.id}`)}
              >
                <TableCell className="font-medium text-xs text-muted-foreground pl-8">
                  {item.id.substring(0, 8)}...
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-muted flex items-center justify-center text-primary border border-background shadow-sm">
                      <Pill className="h-4 w-4" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-foreground">{item.nama_obat}</span>
                      <span className="text-[10px] text-muted-foreground uppercase">{item.satuan}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-sm font-bold text-muted-foreground">{item.kategori}</TableCell>
                <TableCell className="text-right font-bold tabular-nums">
                  <span className={item.stok < 20 ? "text-rose-600" : "text-foreground"}>
                    {item.stok}
                  </span>
                </TableCell>
                <TableCell className="text-right text-sm font-bold text-primary tabular-nums">
                  Rp {formatNumber(item.harga_jual)}
                </TableCell>
                <TableCell>
                  <Badge 
                    className={`border-none ${
                      item.stok > 20 ? "bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20" : 
                      item.stok > 0 ? "bg-amber-500/10 text-amber-600 hover:bg-amber-500/20" : 
                      "bg-rose-500/10 text-rose-600 hover:bg-rose-500/20"
                    }`}
                  >
                    {item.stok <= 20 && item.stok > 0 && <AlertTriangle className="h-3 w-3 mr-1" />}
                    {item.stok > 20 ? "Tersedia" : item.stok > 0 ? "Stok Menipis" : "Habis"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right pr-8">
                  <DropdownMenu>
                    <DropdownMenuTrigger render={
                      <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    } />
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Kelola Stok</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={(e) => { e.stopPropagation(); router.push(`/farmasi/${item.id}`); }}>
                        <Package className="h-4 w-4 mr-2" /> Detail Produk
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={(e) => { e.stopPropagation(); router.push(`/farmasi/${item.id}/edit`); }}>
                        <Edit className="h-4 w-4 mr-2" /> Edit Data
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem 
                        className="text-destructive focus:text-destructive"
                        onClick={(e) => { e.stopPropagation(); handleDelete(item.id, item.nama_obat); }}
                      >
                        <Trash2 className="h-4 w-4 mr-2" /> {isDeleting === item.id ? "Menghapus..." : "Hapus"}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
            {initialObat.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                  Tidak ada data obat.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
