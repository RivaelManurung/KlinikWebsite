"use client"

import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  Edit, 
  Pill, 
  History, 
  Package, 
  TrendingUp, 
  Calendar, 
  AlertTriangle,
  ArrowRight,
  Printer,
  Trash2
} from "lucide-react"
import { formatNumber } from "@/lib/utils"
import Link from "next/link"
import { toast } from "sonner"

// Mock data - in a real app this would be fetched from an API based on the ID
const stockData = [
  { id: "OBT-001", name: "Paracetamol 500mg", type: "Tablet", category: "Analgesik", stock: 150, unit: "Strip", price: 15000, status: "Tersedia", manufacturer: "Kimia Farma", description: "Obat penurun panas dan pereda nyeri yang mengandung Paracetamol 500mg.", lastRestock: "2023-10-15", expiryDate: "2025-12-30" },
  { id: "OBT-002", name: "Amoxicillin 500mg", type: "Kapsul", category: "Antibiotik", stock: 12, unit: "Box", price: 45000, status: "Stok Menipis", manufacturer: "Phapros", description: "Antibiotik golongan penisilin untuk mengobati berbagai infeksi bakteri.", lastRestock: "2023-09-20", expiryDate: "2024-08-15" },
  { id: "OBT-003", name: "Cetirizine Syrup", type: "Sirup", category: "Antihistamin", stock: 45, unit: "Botol", price: 25000, status: "Tersedia", manufacturer: "Indofarma", description: "Obat antihistamin untuk meredakan gejala alergi.", lastRestock: "2023-11-02", expiryDate: "2025-05-10" },
  { id: "OBT-004", name: "Betadine 30ml", type: "Cairan", category: "Antiseptik", stock: 0, unit: "Botol", price: 18000, status: "Habis", manufacturer: "Mundipharma", description: "Cairan antiseptik untuk luka luar.", lastRestock: "2023-08-10", expiryDate: "2026-01-20" },
]

const activityLogs = [
  { date: "2023-11-20 10:15", user: "Dr. Budi", action: "Resep Keluar", amount: "-2 Strip", stockAfter: "150" },
  { date: "2023-11-15 09:00", user: "Admin Farmasi", action: "Stok Masuk", amount: "+50 Strip", stockAfter: "152" },
  { date: "2023-11-10 14:30", user: "Dr. Siti", action: "Resep Keluar", amount: "-1 Strip", stockAfter: "102" },
]

export default function PharmacyDetailPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  
  const item = stockData.find(s => s.id === id) || stockData[0]

  const handleDelete = () => {
    toast.error(`Item ${item.name} berhasil dihapus`)
    router.push("/farmasi")
  }

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.push("/farmasi")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-bold tracking-tight">{item.name}</h1>
              <Badge variant="outline" className="text-[10px] font-mono">{item.id}</Badge>
            </div>
            <p className="text-muted-foreground">{item.category} • {item.type}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => window.print()}>
            <Printer className="h-4 w-4 mr-2" /> Cetak Label
          </Button>
          <Link href={`/farmasi/${item.id}/edit`}>
            <Button size="sm" className="bg-primary">
              <Edit className="h-4 w-4 mr-2" /> Edit Item
            </Button>
          </Link>
          <Button variant="destructive" size="sm" onClick={handleDelete}>
            <Trash2 className="h-4 w-4 mr-2" /> Hapus
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Quick Info Cards */}
        <Card className="shadow-none border-border/50">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs uppercase tracking-wider font-semibold">Harga Jual</CardDescription>
            <CardTitle className="text-2xl font-bold text-primary">Rp {formatNumber(item.price)}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-[10px] text-muted-foreground flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-green-500" /> +5% dari bulan lalu
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-none border-border/50">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs uppercase tracking-wider font-semibold">Stok Saat Ini</CardDescription>
            <CardTitle className={`text-2xl font-bold ${item.stock < 20 ? "text-rose-500" : ""}`}>
              {item.stock} {item.unit}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Badge 
              variant={item.status === "Tersedia" ? "secondary" : item.status === "Stok Menipis" ? "default" : "outline"}
              className="font-normal text-[10px]"
            >
              {item.status === "Stok Menipis" && <AlertTriangle className="h-3 w-3 mr-1" />}
              {item.status}
            </Badge>
          </CardContent>
        </Card>

        <Card className="shadow-none border-border/50">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs uppercase tracking-wider font-semibold">Kadaluarsa</CardDescription>
            <CardTitle className="text-2xl font-bold">{item.expiryDate}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-[10px] text-muted-foreground flex items-center gap-1">
              <Calendar className="h-3 w-3" /> Berakhir dalam 2 tahun
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Card className="shadow-none border-border/50">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Package className="h-5 w-5 text-muted-foreground" /> Detail Produk
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-semibold text-muted-foreground uppercase">Produsen</label>
                  <p className="text-sm font-medium">{item.manufacturer}</p>
                </div>
                <div>
                  <label className="text-[10px] font-semibold text-muted-foreground uppercase">Tipe Sediaan</label>
                  <p className="text-sm font-medium">{item.type}</p>
                </div>
                <div>
                  <label className="text-[10px] font-semibold text-muted-foreground uppercase">Terakhir Restock</label>
                  <p className="text-sm font-medium">{item.lastRestock}</p>
                </div>
                <div>
                  <label className="text-[10px] font-semibold text-muted-foreground uppercase">Kategori</label>
                  <p className="text-sm font-medium">{item.category}</p>
                </div>
              </div>
              <div className="pt-2 border-t">
                <label className="text-[10px] font-semibold text-muted-foreground uppercase">Deskripsi</label>
                <p className="text-sm text-muted-foreground leading-relaxed mt-1">
                  {item.description}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-none border-border/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <History className="h-5 w-5 text-muted-foreground" /> Riwayat Aktivitas
              </CardTitle>
              <Button variant="ghost" size="sm" className="text-xs">Lihat Semua <ArrowRight className="h-3 w-3 ml-1" /></Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activityLogs.map((log, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b last:border-0">
                    <div className="flex gap-3">
                      <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                        <History className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{log.action}</p>
                        <p className="text-[10px] text-muted-foreground">{log.date} • Oleh {log.user}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-bold ${log.amount.startsWith("+") ? "text-green-600" : "text-rose-600"}`}>
                        {log.amount}
                      </p>
                      <p className="text-[10px] text-muted-foreground">Sisa: {log.stockAfter}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="shadow-none border-border/50 bg-primary/5">
            <CardHeader>
              <CardTitle className="text-lg">Tips Penyimpanan</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground space-y-2">
              <p>• Simpan pada suhu kamar (15-30°C).</p>
              <p>• Hindari dari sinar matahari langsung dan kelembapan tinggi.</p>
              <p>• Jauhkan dari jangkauan anak-anak.</p>
            </CardContent>
          </Card>

          <Card className="shadow-none border-border/50">
            <CardHeader>
              <CardTitle className="text-lg">Informasi Tambahan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">SKU Number</span>
                  <span className="font-mono">SKU-99021-P</span>
               </div>
               <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Rack Location</span>
                  <span className="font-medium">A-12-04</span>
               </div>
               <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Supplier</span>
                  <span className="font-medium text-primary underline cursor-pointer">Bina Sanata Phapros</span>
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
