"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { BarChart as ChartIcon, Calendar, TrendingUp, Users, Clock, Filter, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function PatientVisitReportPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Laporan Kunjungan</h1>
            <p className="text-muted-foreground">Statistik kunjungan pasien harian, mingguan, dan bulanan.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" /> Filter Periode
          </Button>
          <Button>
            <Download className="h-4 w-4 mr-2" /> Export Excel
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Kunjungan Hari Ini", value: "42", trend: "+12%", color: "text-emerald-600" },
          { label: "Rata-rata Harian", value: "35", trend: "+5%", color: "text-emerald-600" },
          { label: "Kunjungan Tertinggi", value: "68", trend: "0%", color: "text-muted-foreground" },
          { label: "Total Bulan Ini", value: "1.284", trend: "+18%", color: "text-emerald-600" },
        ].map((stat, i) => (
          <Card key={i}>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-bold uppercase text-muted-foreground">{stat.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className={`text-[10px] font-bold mt-1 flex items-center gap-1 ${stat.color}`}>
                <TrendingUp className="h-3 w-3" /> {stat.trend} dari periode lalu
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
                <CardTitle>Grafik Tren Kunjungan</CardTitle>
                <CardDescription>Analisis volume pasien per hari dalam 30 hari terakhir.</CardDescription>
              </div>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full bg-muted/20 border border-dashed rounded-xl flex items-center justify-center">
               <div className="text-center">
                 <ChartIcon className="h-10 w-10 text-muted-foreground/30 mx-auto mb-2" />
                 <p className="text-xs text-muted-foreground">Preview Grafik Kunjungan</p>
               </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Distribusi Poli</CardTitle>
            <CardDescription>Kunjungan per poliklinik.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { name: "Poli Umum", count: 245, color: "bg-blue-500" },
              { name: "Poli Gigi", count: 120, color: "bg-emerald-500" },
              { name: "Poli KIA", count: 85, color: "bg-rose-500" },
            ].map((p, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span>{p.name}</span>
                  <span>{p.count}</span>
                </div>
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                  <div className={`h-full ${p.color}`} style={{ width: `${(p.count/450)*100}%` }} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
