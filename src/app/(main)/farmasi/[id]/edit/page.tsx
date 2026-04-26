"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  ArrowLeft, 
  Save, 
  X, 
  Pill, 
  Info,
  Calendar,
  DollarSign,
  Package,
  Layers
} from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"

// Mock data
const stockData = [
  { id: "OBT-001", name: "Paracetamol 500mg", type: "Tablet", category: "Analgesik", stock: 150, unit: "Strip", price: 15000, status: "Tersedia", manufacturer: "Kimia Farma", description: "Obat penurun panas dan pereda nyeri yang mengandung Paracetamol 500mg.", lastRestock: "2023-10-15", expiryDate: "2025-12-30" },
  { id: "OBT-002", name: "Amoxicillin 500mg", type: "Kapsul", category: "Antibiotik", stock: 12, unit: "Box", price: 45000, status: "Stok Menipis", manufacturer: "Phapros", description: "Antibiotik golongan penisilin untuk mengobati berbagai infeksi bakteri.", lastRestock: "2023-09-20", expiryDate: "2024-08-15" },
  { id: "OBT-003", name: "Cetirizine Syrup", type: "Sirup", category: "Antihistamin", stock: 45, unit: "Botol", price: 25000, status: "Tersedia", manufacturer: "Indofarma", description: "Obat antihistamin untuk meredakan gejala alergi.", lastRestock: "2023-11-02", expiryDate: "2025-05-10" },
  { id: "OBT-004", name: "Betadine 30ml", type: "Cairan", category: "Antiseptik", stock: 0, unit: "Botol", price: 18000, status: "Habis", manufacturer: "Mundipharma", description: "Cairan antiseptik untuk luka luar.", lastRestock: "2023-08-10", expiryDate: "2026-01-20" },
]

function EditForm({ item, id }: { item: typeof stockData[0], id: string }) {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: item.name,
    type: item.type,
    category: item.category,
    stock: item.stock.toString(),
    unit: item.unit,
    price: item.price.toString(),
    status: item.status,
    manufacturer: item.manufacturer,
    description: item.description,
    expiryDate: item.expiryDate
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success(`Perubahan pada ${formData.name} berhasil disimpan`)
    router.push(`/farmasi/${id}`)
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="shadow-none border-border/50">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Info className="h-5 w-5 text-muted-foreground" /> Informasi Umum
            </CardTitle>
            <CardDescription>Detail dasar produk farmasi.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Nama Item</Label>
              <div className="relative">
                <Pill className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  id="name" 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="category">Kategori</Label>
                <Select 
                  value={formData.category} 
                  onValueChange={(val: string) => setFormData({...formData, category: val})}
                >
                  <SelectTrigger id="category" className="relative pl-10">
                    <Layers className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <SelectValue placeholder="Pilih Kategori" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Analgesik">Analgesik</SelectItem>
                    <SelectItem value="Antibiotik">Antibiotik</SelectItem>
                    <SelectItem value="Antihistamin">Antihistamin</SelectItem>
                    <SelectItem value="Antiseptik">Antiseptik</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="type">Tipe Sediaan</Label>
                <Select 
                  value={formData.type} 
                  onValueChange={(val: string) => setFormData({...formData, type: val})}
                >
                  <SelectTrigger id="type" className="relative pl-10">
                    <Pill className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <SelectValue placeholder="Pilih Tipe" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Tablet">Tablet</SelectItem>
                    <SelectItem value="Kapsul">Kapsul</SelectItem>
                    <SelectItem value="Sirup">Sirup</SelectItem>
                    <SelectItem value="Cairan">Cairan</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="manufacturer">Produsen / Manufacturer</Label>
              <Input 
                id="manufacturer" 
                value={formData.manufacturer} 
                onChange={(e) => setFormData({...formData, manufacturer: e.target.value})}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Deskripsi</Label>
              <Textarea 
                id="description" 
                value={formData.description} 
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="min-h-[100px]"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-none border-border/50">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Package className="h-5 w-5 text-muted-foreground" /> Inventaris & Harga
            </CardTitle>
            <CardDescription>Kelola jumlah stok dan harga jual.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="stock">Stok Saat Ini</Label>
                <div className="relative">
                  <Layers className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="stock" 
                    type="number" 
                    value={formData.stock} 
                    onChange={(e) => setFormData({...formData, stock: e.target.value})}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="unit">Satuan</Label>
                <Input 
                  id="unit" 
                  value={formData.unit} 
                  onChange={(e) => setFormData({...formData, unit: e.target.value})}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="status">Status</Label>
                <Select 
                  value={formData.status} 
                  onValueChange={(val: string) => setFormData({...formData, status: val})}
                >
                  <SelectTrigger id="status" className="relative pl-10">
                    <Info className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <SelectValue placeholder="Pilih Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Tersedia">Tersedia</SelectItem>
                    <SelectItem value="Stok Menipis">Stok Menipis</SelectItem>
                    <SelectItem value="Habis">Habis</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="price">Harga Jual (Rp)</Label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="price" 
                    type="number" 
                    value={formData.price} 
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="expiry">Tanggal Kadaluarsa</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="expiry" 
                    type="date" 
                    value={formData.expiryDate} 
                    onChange={(e) => setFormData({...formData, expiryDate: e.target.value})}
                    className="pl-10"
                  />
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end gap-3 border-t pt-6">
            <Button type="button" variant="outline" onClick={() => router.push(`/farmasi/${id}`)}>
              <X className="h-4 w-4 mr-2" /> Batal
            </Button>
            <Button type="submit" className="bg-primary">
              <Save className="h-4 w-4 mr-2" /> Simpan Perubahan
            </Button>
          </CardFooter>
        </Card>
      </div>
    </form>
  )
}

export default function PharmacyEditPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  
  const item = stockData.find(s => s.id === id) || stockData[0]

  return (
    <div className="space-y-6 pb-10">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.push(`/farmasi/${id}`)}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Edit Item</h1>
          <p className="text-muted-foreground">Sesuaikan informasi detail untuk {item.name}</p>
        </div>
      </div>

      <EditForm key={id} item={item} id={id} />
    </div>
  )
}
