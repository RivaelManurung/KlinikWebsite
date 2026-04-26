"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { DollarSign, TrendingUp, TrendingDown, Calendar, Filter, Download, PieChart as ChartIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function RevenueReportPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 border border-emerald-500/20">
            <DollarSign className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Laporan Pendapatan</h1>
            <p className="text-muted-foreground">Monitor arus kas, omzet, dan performa finansial klinik.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" /> Filter Periode
          </Button>
          <Button className="bg-emerald-600 hover:bg-emerald-700">
            <Download className="h-4 w-4 mr-2" /> Export Financial Report
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Pendapatan (Bulan Ini)", value: "Rp 128.450.000", trend: "+8.2%", color: "text-emerald-600" },
          { label: "Rata-rata per Transaksi", value: "Rp 245.000", trend: "+2.1%", color: "text-emerald-600" },
          { label: "Klaim Asuransi Pending", value: "Rp 15.200.000", trend: "+12.5%", color: "text-amber-600" },
          { label: "Net Profit Estimasi", value: "Rp 42.100.000", trend: "-1.2%", color: "text-rose-600" },
        ].map((stat, i) => (
          <Card key={i}>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-bold uppercase text-muted-foreground">{stat.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold">{stat.value}</div>
              <div className={`text-[10px] font-bold mt-1 flex items-center gap-1 ${stat.color}`}>
                {stat.trend.startsWith("+") ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {stat.trend} dari bulan lalu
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
                <CardTitle>Grafik Pendapatan Bulanan</CardTitle>
                <CardDescription>Visualisasi pertumbuhan omzet dalam setahun terakhir.</CardDescription>
              </div>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full bg-muted/20 border border-dashed rounded-xl flex items-center justify-center">
               <div className="text-center">
                 <ChartIcon className="h-10 w-10 text-muted-foreground/30 mx-auto mb-2" />
                 <p className="text-xs text-muted-foreground">Preview Grafik Financial</p>
               </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sumber Pendapatan</CardTitle>
            <CardDescription>Berdasarkan metode pembayaran.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { name: "Tunai / Cash", percent: 45, color: "bg-emerald-500" },
              { name: "Transfer / QRIS", percent: 35, color: "bg-blue-500" },
              { name: "Asuransi / BPJS", percent: 20, color: "bg-amber-500" },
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
