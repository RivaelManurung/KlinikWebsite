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
  Edit, 
  Trash2,
  Filter,
  Download,
  Tag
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
import { toast } from "sonner"

const initialCategories = [
  { id: "CAT-001", name: "BPJS", description: "Pasien dengan penjaminan JKN/BPJS Kesehatan", count: 1240, color: "bg-emerald-500" },
  { id: "CAT-002", name: "Umum", description: "Pasien dengan pembayaran mandiri/cash", count: 850, color: "bg-blue-500" },
  { id: "CAT-003", name: "Asuransi", description: "Pasien dengan penjaminan asuransi swasta", count: 320, color: "bg-purple-500" },
]

export default function KategoriPasienPage() {
  const [categories, setCategories] = useState(initialCategories)
  const [searchTerm, setSearchTerm] = useState("")

  const handleDelete = (id: string, name: string) => {
    setCategories(categories.filter(c => c.id !== id))
    toast.error(`Kategori ${name} telah dihapus`)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Kategori Pasien</h1>
        <p className="text-muted-foreground">Manajemen pengelompokan pasien berdasarkan jenis layanan dan penjaminan.</p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Cari kategori..." 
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
          <Dialog>
            <DialogTrigger render={
              <Button>
                <Plus className="h-4 w-4 mr-2" /> Kategori Baru
              </Button>
            } />
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Tambah Kategori</DialogTitle>
                <DialogDescription>
                  Buat pengelompokan pasien baru untuk sistem billing dan laporan.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="cat-name">Nama Kategori</Label>
                  <Input id="cat-name" placeholder="Contoh: Asuransi Prudential" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="cat-desc">Deskripsi</Label>
                  <Input id="cat-desc" placeholder="Keterangan singkat..." />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Simpan Kategori</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[150px] pl-8">ID Kategori</TableHead>
              <TableHead>Nama Kategori</TableHead>
              <TableHead>Deskripsi Layanan</TableHead>
              <TableHead>Jumlah Pasien</TableHead>
              <TableHead className="text-right pr-8">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase())).map((category) => (
              <TableRow key={category.id}>
                <TableCell className="font-medium pl-8">{category.id}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className={`h-3 w-3 rounded-full ${category.color} shadow-sm`} />
                    <span className="font-bold text-foreground">{category.name}</span>
                  </div>
                </TableCell>
                <TableCell>{category.description}</TableCell>
                <TableCell>
                  <Badge variant="secondary">
                    {category.count.toLocaleString()} Pasien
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
                        <Tag className="h-4 w-4 mr-2" /> Detail Statistik
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="h-4 w-4 mr-2" /> Edit Kategori
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem 
                        className="text-destructive focus:text-destructive"
                        onClick={() => handleDelete(category.id, category.name)}
                      >
                        <Trash2 className="h-4 w-4 mr-2" /> Hapus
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
