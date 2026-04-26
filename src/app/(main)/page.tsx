import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Stethoscope, Users, Calendar, Activity, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <div className="flex flex-col gap-8 py-4">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
          Selamat Datang, Admin
        </h1>
        <p className="text-xl text-muted-foreground">
          Sistem Informasi Manajemen Klinik (Clinic CRM) Terintegrasi.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="relative overflow-hidden group">
          <CardHeader>
            <Users className="h-8 w-8 text-primary mb-2" />
            <CardTitle>Manajemen Pasien</CardTitle>
            <CardDescription>Kelola data demografis dan riwayat pasien.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/pasien">
              <Button variant="ghost" className="p-0 group-hover:translate-x-1 transition-transform">
                Buka Data Pasien <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Users className="h-24 w-24" />
          </div>
        </Card>

        <Card className="relative overflow-hidden group">
          <CardHeader>
            <Calendar className="h-8 w-8 text-primary mb-2" />
            <CardTitle>Janji Temu</CardTitle>
            <CardDescription>Jadwalkan kunjungan dan kelola antrian.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/janji-temu">
              <Button variant="ghost" className="p-0 group-hover:translate-x-1 transition-transform">
                Lihat Jadwal <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
           <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Calendar className="h-24 w-24" />
          </div>
        </Card>

        <Card className="relative overflow-hidden group">
          <CardHeader>
            <Stethoscope className="h-8 w-8 text-primary mb-2" />
            <CardTitle>Layanan Medis</CardTitle>
            <CardDescription>Input rekam medis dan hasil pemeriksaan.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/rekam-medis">
              <Button variant="ghost" className="p-0 group-hover:translate-x-1 transition-transform">
                Rekam Medis <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
           <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Stethoscope className="h-24 w-24" />
          </div>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Status Klinik</CardTitle>
              <Activity className="h-4 w-4 text-green-500 animate-pulse" />
            </div>
            <CardDescription>Kondisi operasional saat ini.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b">
              <span className="text-sm font-medium">Antrian Berjalan</span>
              <span className="text-sm font-bold">12 Pasien</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b">
              <span className="text-sm font-medium">Dokter Praktik</span>
              <span className="text-sm font-bold">4 Dokter</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm font-medium">Waktu Tunggu Estimasi</span>
              <span className="text-sm font-bold text-yellow-600">~25 Menit</span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-primary text-primary-foreground">
          <CardHeader>
            <CardTitle>Ringkasan Harian</CardTitle>
            <CardDescription className="text-primary-foreground/70">Statistik performa hari ini.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-3xl font-bold">42</p>
                <p className="text-xs opacity-70">Total Kunjungan</p>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-bold">Rp 5.2M</p>
                <p className="text-xs opacity-70">Estimasi Billing</p>
              </div>
            </div>
            <Link href="/dashboard">
              <Button variant="secondary" className="w-full mt-6">
                Lihat Detail Dashboard
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
