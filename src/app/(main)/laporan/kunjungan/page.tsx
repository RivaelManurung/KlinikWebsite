"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart as ChartIcon, Calendar } from "lucide-react"

export default function PatientVisitReportPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Laporan Kunjungan</h1>
        <p className="text-muted-foreground">Statistik kunjungan pasien harian, mingguan, dan bulanan.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Kunjungan Hari Ini", value: "42" },
          { label: "Rata-rata Harian", value: "35" },
          { label: "Kunjungan Tertinggi", value: "68" },
          { label: "Total Bulan Ini", value: "1.284" },
        ].map((stat, i) => (
          <Card key={i}>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground uppercase">{stat.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Grafik Tren Kunjungan</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-[400px] w-full bg-muted/10 border-2 border-dashed rounded-xl flex items-center justify-center">
             <ChartIcon className="h-12 w-12 text-muted-foreground opacity-20" />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
