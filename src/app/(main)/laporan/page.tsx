"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download, TrendingUp, Users, Calendar, Activity } from "lucide-react"

export default function ReportsPage() {
  const reports = [
    { title: "Laporan Kunjungan bulanan", desc: "Statistik pasien baru vs lama.", icon: Users },
    { title: "Laporan Pendapatan", desc: "Rincian harian, mingguan, bulanan.", icon: TrendingUp },
    { title: "Stok Obat Menipis", desc: "Daftar obat yang perlu dipesan ulang.", icon: Activity },
    { title: "Rekapitulasi Layanan KIA", desc: "Laporan kesehatan ibu dan anak.", icon: FileText },
  ]

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Laporan & Analisis</h1>
        <p className="text-muted-foreground text-sm">Download dan tinjau data operasional klinik Anda.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        {reports.map((report, i) => (
          <Card key={i} className="shadow-none border-border/50 bg-card/50 hover:bg-muted/30 transition-colors cursor-pointer group">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center group-hover:bg-foreground group-hover:text-background transition-colors">
                <report.icon className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <CardTitle className="text-lg">{report.title}</CardTitle>
                <CardDescription>{report.desc}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex justify-end pt-0">
               <Button variant="outline" size="sm" className="gap-2">
                  <Download className="h-4 w-4" /> Export PDF/Excel
               </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-none border-border/50 bg-card/50">
         <CardHeader>
            <CardTitle>Log Aktivitas Laporan</CardTitle>
            <CardDescription>Riwayat laporan yang baru saja di-generate.</CardDescription>
         </CardHeader>
         <CardContent>
            <div className="space-y-4">
               {[
                 { user: "Admin", action: "Export Pendapatan", time: "10 menit yang lalu" },
                 { user: "dr. Andi", action: "Lihat Rekap Pasien", time: "2 jam yang lalu" },
                 { user: "Admin", action: "Export Stok Obat", time: "5 jam yang lalu" },
               ].map((log, i) => (
                 <div key={i} className="flex justify-between items-center text-sm border-b border-border/50 pb-2 last:border-0">
                    <div>
                       <span className="font-semibold">{log.user}</span>
                       <span className="text-muted-foreground ml-2">{log.action}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{log.time}</span>
                 </div>
               ))}
            </div>
         </CardContent>
      </Card>
    </div>
  )
}
