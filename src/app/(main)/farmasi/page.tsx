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
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  MoreHorizontal, 
  Pill, 
  AlertTriangle, 
  ArrowUpDown,
  Package,
  Layers,
  History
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
import { formatNumber } from "@/lib/utils"

const initialStock = [
  { id: "OBT-001", name: "Paracetamol 500mg", type: "Tablet", category: "Analgesik", stock: 150, unit: "Strip", price: 15000, status: "Tersedia" },
  { id: "OBT-002", name: "Amoxicillin 500mg", type: "Kapsul", category: "Antibiotik", stock: 12, unit: "Box", price: 45000, status: "Stok Menipis" },
  { id: "OBT-003", name: "Cetirizine Syrup", type: "Sirup", category: "Antihistamin", stock: 45, unit: "Botol", price: 25000, status: "Tersedia" },
  { id: "OBT-004", name: "Betadine 30ml", type: "Cairan", category: "Antiseptik", stock: 0, unit: "Botol", price: 18000, status: "Habis" },
]

export default function PharmacyPage() {
  const router = useRouter()
  const [stock, setStock] = useState(initialStock)
  const [searchTerm, setSearchTerm] = useState("")

  const handleDelete = (id: string, name: string) => {
    setStock(stock.filter(s => s.id !== id))
    toast.error(`Obat ${name} telah dihapus dari sistem`)
  }

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success("Stok obat baru berhasil ditambahkan")
  }

  return (
    <div className="space-y-6 pb-10 font-sans">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-800 uppercase">Farmasi & Inventaris</h1>
          <p className="text-muted-foreground font-medium">Kelola persediaan obat, alat kesehatan, dan logistik medik.</p>
        </div>
        <Dialog>
          <DialogTrigger
            render={
              <Button className="flex items-center gap-2 bg-primary px-6 h-11 rounded-xl shadow-lg shadow-primary/20 hover:shadow-none transition-all">
                <Plus className="h-4 w-4" /> Tambah Item Inventaris
              </Button>
            }
          />
          <DialogContent className="sm:max-w-[480px] rounded-[2rem] border-none shadow-2xl">
            <form onSubmit={handleAdd}>
              <DialogHeader>
                <DialogTitle className="text-2xl font-black tracking-tight uppercase">Input Item Baru</DialogTitle>
                <DialogDescription className="font-medium">
                  Masukkan data obat atau alkes ke dalam database.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-6 py-6">
                <div className="grid gap-2">
                  <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Nama Produk</Label>
                  <Input placeholder="Contoh: Amoxicillin 500mg" className="h-12 rounded-xl bg-slate-50 border-slate-100" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div className="grid gap-2">
                      <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Kategori</Label>
                      <Select>
                        <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-slate-100">
                          <SelectValue placeholder="Pilih" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                          <SelectItem value="analgesik">Analgesik</SelectItem>
                          <SelectItem value="antibiotik">Antibiotik</SelectItem>
                        </SelectContent>
                      </Select>
                   </div>
                   <div className="grid gap-2">
                      <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Tipe Sediaan</Label>
                      <Input placeholder="Tablet/Sirup" className="h-12 rounded-xl bg-slate-50 border-slate-100" required />
                   </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div className="grid gap-2">
                      <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Stok Awal</Label>
                      <Input type="number" className="h-12 rounded-xl bg-slate-50 border-slate-100" required />
                   </div>
                   <div className="grid gap-2">
                      <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Harga Satuan</Label>
                      <Input type="number" className="h-12 rounded-xl bg-slate-50 border-slate-100" required />
                   </div>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" className="w-full h-12 rounded-xl font-bold uppercase tracking-widest">Daftarkan Produk</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Cari nama obat, kode SKU, atau kategori..." 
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
              <TableHead className="w-[120px] font-black text-slate-500 uppercase text-[10px] tracking-widest pl-8">Item ID</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Detail Produk</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Kategori</TableHead>
              <TableHead className="text-right font-black text-slate-500 uppercase text-[10px] tracking-widest">Stok</TableHead>
              <TableHead className="text-right font-black text-slate-500 uppercase text-[10px] tracking-widest">Harga Jual</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Status</TableHead>
              <TableHead className="text-right font-black text-slate-500 uppercase text-[10px] tracking-widest pr-8">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {stock.filter(s => 
              s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
              s.category.toLowerCase().includes(searchTerm.toLowerCase())
            ).map((item) => (
              <TableRow 
                key={item.id} 
                className="hover:bg-slate-50/50 transition-colors border-slate-50 cursor-pointer"
                onClick={() => router.push(`/farmasi/${item.id}`)}
              >
                <TableCell className="font-mono text-xs font-bold text-slate-400 pl-8">{item.id}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-4 py-2">
                    <div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center text-primary border border-blue-100">
                      <Pill className="h-5 w-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-black text-slate-800 leading-none mb-1">{item.name}</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.type}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-xs font-bold text-slate-600">{item.category}</TableCell>
                <TableCell className="text-right font-black tabular-nums">
                  <span className={item.stock < 20 ? "text-rose-600" : "text-slate-800"}>
                    {item.stock}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 ml-1 uppercase">{item.unit}</span>
                </TableCell>
                <TableCell className="text-right text-sm font-black text-primary tracking-tighter tabular-nums">
                  Rp {formatNumber(item.price)}
                </TableCell>
                <TableCell>
                  <Badge 
                    className={`font-black text-[10px] uppercase tracking-widest px-3 py-1 ${item.status === "Tersedia" ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100" : item.status === "Stok Menipis" ? "bg-amber-100 text-amber-700 hover:bg-amber-100" : "bg-rose-100 text-rose-700 hover:bg-rose-100"}`}
                  >
                    {item.status === "Stok Menipis" && <AlertTriangle className="h-3 w-3 mr-1" />}
                    {item.status}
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
                        <DropdownMenuLabel className="text-[10px] font-black uppercase text-slate-400 tracking-widest px-3 py-2">Kelola Stok</DropdownMenuLabel>
                        <DropdownMenuItem 
                          className="flex items-center gap-3 rounded-xl py-2.5 px-3 focus:bg-slate-50"
                          onClick={(e) => {
                            e.stopPropagation()
                            router.push(`/farmasi/${item.id}`)
                          }}
                        >
                          <Package className="h-4 w-4 text-slate-500" /> 
                          <span className="font-bold text-slate-700">Detail Produk</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          className="flex items-center gap-3 rounded-xl py-2.5 px-3 focus:bg-slate-50"
                          onClick={(e) => {
                            e.stopPropagation()
                            router.push(`/farmasi/${item.id}/edit`)
                          }}
                        >
                          <Edit className="h-4 w-4 text-slate-500" /> 
                          <span className="font-bold text-slate-700">Edit Data</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="flex items-center gap-3 rounded-xl py-2.5 px-3 focus:bg-slate-50">
                          <ArrowUpDown className="h-4 w-4 text-slate-500" /> 
                          <span className="font-bold text-slate-700">Update Stok</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="flex items-center gap-3 rounded-xl py-2.5 px-3 focus:bg-slate-50">
                          <History className="h-4 w-4 text-slate-500" /> 
                          <span className="font-bold text-slate-700">Riwayat Keluar</span>
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                      <DropdownMenuSeparator className="bg-slate-50 mx-2 my-2" />
                      <DropdownMenuItem 
                        className="flex items-center gap-3 text-destructive rounded-xl py-2.5 px-3 focus:bg-rose-50 focus:text-destructive"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleDelete(item.id, item.name)
                        }}
                      >
                        <Trash2 className="h-4 w-4" /> 
                        <span className="font-black">Hapus Produk</span>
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
