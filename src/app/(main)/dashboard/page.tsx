"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Users, 
  Calendar, 
  Activity, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  Clock,
  CheckCircle2,
  MoreVertical,
  Stethoscope,
  PlusCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
} from "recharts"
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent,
  type ChartConfig 
} from "@/components/ui/chart"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { toast } from "sonner"

const visitData = [
  { month: "Jan", visits: 120, revenue: 12000000 },
  { month: "Feb", visits: 150, revenue: 15000000 },
  { month: "Mar", visits: 180, revenue: 18500000 },
  { month: "Apr", visits: 140, revenue: 14000000 },
  { month: "May", visits: 210, revenue: 22000000 },
  { month: "Jun", visits: 250, revenue: 28000000 },
]

const poliData = [
  { name: "Umum", value: 400, fill: "var(--color-umum)" },
  { name: "Gigi", value: 300, fill: "var(--color-gigi)" },
  { name: "KIA", value: 200, fill: "var(--color-kia)" },
  { name: "Lab", value: 150, fill: "var(--color-lab)" },
]

const chartConfig = {
  visits: {
    label: "Kunjungan",
    color: "var(--foreground)",
  },
  umum: { label: "Poli Umum", color: "var(--foreground)" },
  gigi: { label: "Poli Gigi", color: "oklch(0.556 0 0)" },
  kia: { label: "Poli KIA", color: "oklch(0.708 0 0)" },
  lab: { label: "Lab", color: "oklch(0.87 0 0)" },
} satisfies ChartConfig

export default function DashboardPage() {
  const handleCall = (no: string, poli: string) => {
    if (!window.speechSynthesis) return
    const formattedNo = no.split("").join(" ")
    const text = `Antrian nomor ${formattedNo}, silakan memasuki ${poli}.`
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = "id-ID"
    utterance.rate = 0.9
    window.speechSynthesis.speak(utterance)
    toast.success(`Memanggil antrian ${no}...`)
  }

  return (
    <div className="flex flex-col gap-8 pb-10">
      {/* Header Section */}
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
          <p className="text-muted-foreground">Monitor performa operasional klinik Anda secara real-time.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">Download Report</Button>
          <Button size="sm">Add Appointment</Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-none border-border/50 bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Pasien</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,284</div>
            <div className="flex items-center text-xs text-muted-foreground mt-1">
              <span className="font-medium text-foreground mr-1">+12.5%</span>
              <span>bulan ini</span>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-none border-border/50 bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Janji Temu Hari Ini</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42</div>
            <div className="flex items-center text-xs text-muted-foreground mt-1">
              <span className="font-medium text-foreground mr-1">+8</span>
              <span>baru masuk</span>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-none border-border/50 bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pasien Mengantri</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <div className="flex items-center text-xs text-muted-foreground mt-1">
              <span>Estimasi:</span>
              <span className="font-medium text-foreground ml-1">25m</span>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-none border-border/50 bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendapatan Hari Ini</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rp 8.4M</div>
            <div className="flex items-center text-xs text-muted-foreground mt-1">
              <span className="font-medium text-foreground mr-1">-2.4%</span>
              <span>hari ini</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 shadow-sm">
          <CardHeader>
            <CardTitle>Tren Kunjungan Pasien</CardTitle>
            <CardDescription>Jumlah kunjungan dalam 6 bulan terakhir.</CardDescription>
          </CardHeader>
          <CardContent className="px-2 sm:px-6">
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={visitData} margin={{ left: -20, right: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tickMargin={10} />
                  <YAxis axisLine={false} tickLine={false} tickMargin={10} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <defs>
                    <linearGradient id="fillVisits" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-visits)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--color-visits)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area
                    type="monotone"
                    dataKey="visits"
                    stroke="var(--color-visits)"
                    strokeWidth={2}
                    fill="url(#fillVisits)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="col-span-3 shadow-sm">
          <CardHeader>
            <CardTitle>Distribusi Pasien per Poli</CardTitle>
            <CardDescription>Data harian berdasarkan layanan poliklinik.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={poliData} layout="vertical" margin={{ left: 10 }}>
                   <XAxis type="number" hide />
                   <YAxis 
                    dataKey="name" 
                    type="category" 
                    axisLine={false} 
                    tickLine={false} 
                    className="text-xs font-medium"
                  />
                   <ChartTooltip content={<ChartTooltipContent />} />
                   <Bar 
                    dataKey="value" 
                    radius={[0, 4, 4, 0]} 
                    barSize={32}
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="mt-4 grid grid-cols-2 gap-4">
               <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-foreground" />
                  <span className="text-xs text-muted-foreground">Poli Umum</span>
               </div>
               <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Lainnya</span>
               </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Section: Recent Queue & Quick Actions */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Antrian Pasien Hari Ini</CardTitle>
              <CardDescription>Total 12 pasien sedang menunggu.</CardDescription>
            </div>
            <Button variant="ghost" size="sm">Lihat Semua</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { name: "Budi Santoso", id: "PX-012", poli: "Umum", time: "09:30", status: "Periksa" },
                { name: "Rudi Hermawan", id: "PX-015", poli: "Gigi", time: "10:15", status: "Antri" },
                { name: "Siti Aminah", id: "PX-018", poli: "KIA", time: "10:45", status: "Antri" },
                { name: "Ani Wijaya", id: "PX-021", poli: "Umum", time: "11:00", status: "Antri" },
              ].map((patient, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-9 w-9 border">
                      <AvatarImage src={`https://avatar.vercel.sh/${patient.name}.png`} />
                      <AvatarFallback>{patient.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-semibold leading-none">{patient.name}</p>
                      <p className="text-xs text-muted-foreground mt-1">{patient.id} • Poli {patient.poli}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right hidden sm:block">
                      <p className="text-xs font-medium">{patient.time}</p>
                      <p className="text-[10px] text-muted-foreground">Waktu Kedatangan</p>
                    </div>
                    <Badge variant={patient.status === "Periksa" ? "default" : "secondary"}>
                      {patient.status}
                    </Badge>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                       <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Aksi Cepat</CardTitle>
            <CardDescription>Tugas yang sering Anda lakukan.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <Button className="w-full justify-start h-12" variant="outline" onClick={() => handleCall("U-12", "Poli Umum")}>
              <Stethoscope className="mr-3 h-5 w-5 text-foreground" /> 
              <div className="flex flex-col items-start">
                <span className="text-sm font-semibold">Panggil Pasien</span>
                <span className="text-[10px] text-muted-foreground font-normal">Antrian berikutnya (U-12)</span>
              </div>
            </Button>
            <Button className="w-full justify-start h-12" variant="outline">
              <PlusCircle className="mr-3 h-5 w-5 text-foreground" /> 
              <div className="flex flex-col items-start">
                <span className="text-sm font-semibold">Input Pasien Baru</span>
                <span className="text-[10px] text-muted-foreground font-normal">Registrasi manual walk-in</span>
              </div>
            </Button>
            <Button className="w-full justify-start h-12" variant="outline">
              <CheckCircle2 className="mr-3 h-5 w-5 text-foreground" /> 
              <div className="flex flex-col items-start">
                <span className="text-sm font-semibold">Tutup Kasir</span>
                <span className="text-[10px] text-muted-foreground font-normal">Selesaikan transaksi shift ini</span>
              </div>
            </Button>
            
            <div className="mt-4 p-4 rounded-xl bg-muted/50 border border-dashed text-center">
               <Activity className="h-8 w-8 mx-auto text-muted-foreground/50 mb-2" />
               <p className="text-xs font-medium text-muted-foreground">Sistem Sinkronisasi Aktif</p>
               <p className="text-[10px] text-muted-foreground mt-1">Terakhir update: 2 menit yang lalu</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
