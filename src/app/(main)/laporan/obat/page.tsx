"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Pill, TrendingUp, AlertTriangle, Calendar, Filter, Download, Package, BarChart3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function MedicineReportPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
            <Pill className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Laporan Pemakaian Obat</h1>
            <p className="text-muted-foreground">Analisis penggunaan obat, stok kritis, dan prediksi kebutuhan farmasi.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" /> Filter Kategori
          </Button>
          <Button>
            <Download className="h-4 w-4 mr-2" /> Export Inventory
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Obat Keluar", value: "2.450", unit: "Unit", trend: "+15%", color: "text-emerald-600" },
          { label: "Stok Di Bawah Minimum", value: "12", unit: "Item", trend: "Perhatian", color: "text-rose-600" },
          { label: "Obat Segera Kadaluarsa", value: "8", unit: "Item", trend: "< 3 Bln", color: "text-amber-600" },
          { label: "Nilai Inventaris", value: "Rp 85.4M", unit: "Est", trend: "+2.4%", color: "text-emerald-600" },
        ].map((stat, i) => (
          <Card key={i}>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-bold uppercase text-muted-foreground">{stat.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value} <span className="text-sm font-normal text-muted-foreground">{stat.unit}</span></div>
              <div className={`text-[10px] font-bold mt-1 flex items-center gap-1 ${stat.color}`}>
                {stat.label.includes("Stok") || stat.label.includes("Kadaluarsa") ? <AlertTriangle className="h-3 w-3" /> : <TrendingUp className="h-3 w-3" />}
                {stat.trend}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Top 5 Obat Paling Laris</CardTitle>
                <CardDescription>Berdasarkan volume resep keluar bulan ini.</CardDescription>
              </div>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { name: "Paracetamol 500mg", count: 850, stock: 120, status: "Tersedia" },
              { name: "Amoxicillin 500mg", count: 420, stock: 15, status: "Menipis" },
              { name: "Cetirizine Syrup", count: 310, stock: 45, status: "Tersedia" },
              { name: "Mefenamic Acid", count: 280, stock: 60, status: "Tersedia" },
              { name: "Vitamin C 1000mg", count: 150, stock: 200, status: "Tersedia" },
            ].map((o, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b last:border-0">
                <div className="flex items-center gap-3">
                   <div className="h-8 w-8 rounded bg-muted flex items-center justify-center text-[10px] font-bold">{i+1}</div>
                   <div>
                     <p className="text-sm font-bold">{o.name}</p>
                     <p className="text-[10px] text-muted-foreground">{o.count} Unit Terpakai</p>
                   </div>
                </div>
                <Badge variant={o.status === "Tersedia" ? "outline" : "destructive"}>{o.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Analisis Kategori</CardTitle>
            <CardDescription>Persentase penggunaan obat.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { name: "Analgesik", percent: 40, color: "bg-blue-500" },
              { name: "Antibiotik", percent: 25, color: "bg-rose-500" },
              { name: "Vitamin", percent: 20, color: "bg-emerald-500" },
              { name: "Lainnya", percent: 15, color: "bg-amber-500" },
            ].map((p, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span>{p.name}</span>
                  <span>{p.percent}%</span>
                </div>
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                  <div className={`h-full ${p.color}`} style={{ width: `${p.percent}%` }} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
