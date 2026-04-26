import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Stethoscope, Users, Calendar, Activity, ArrowRight, TrendingUp, DollarSign } from "lucide-react"
import Link from "next/link"
import { createClient } from "@/utils/supabase/server"
import { formatNumber } from "@/lib/utils"

export default async function Home() {
  const supabase = await createClient()

  // Fetch quick stats
  const { count: patientCount } = await supabase.from('pasien').select('*', { count: 'exact', head: true })
  const { count: appointmentCount } = await supabase.from('janji_temu').select('*', { count: 'exact', head: true })
  const { data: billingData } = await supabase.from('billing').select('amount')
  
  const totalRevenue = billingData?.reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0) || 0

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-tight">
          Selamat Datang Kembali
        </h1>
        <p className="text-lg text-muted-foreground">
          Monitor dan kelola seluruh operasional klinik dalam satu platform terintegrasi.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="relative overflow-hidden group border-primary/20 bg-primary/5">
          <CardHeader>
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-2">
              <Users className="h-6 w-6" />
            </div>
            <CardTitle>Manajemen Pasien</CardTitle>
            <CardDescription>Kelola data demografis dan riwayat kunjungan pasien.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/pasien">
              <Button variant="ghost" className="p-0 hover:bg-transparent hover:text-primary transition-all group-hover:gap-3 gap-2">
                Buka Data Pasien <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden group">
          <CardHeader>
            <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center text-foreground mb-2">
              <Calendar className="h-6 w-6" />
            </div>
            <CardTitle>Janji Temu</CardTitle>
            <CardDescription>Jadwalkan kunjungan dan monitor antrean poliklinik.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/janji-temu">
              <Button variant="ghost" className="p-0 hover:bg-transparent hover:text-primary transition-all group-hover:gap-3 gap-2">
                Lihat Jadwal <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden group">
          <CardHeader>
            <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center text-foreground mb-2">
              <Stethoscope className="h-6 w-6" />
            </div>
            <CardTitle>Rekam Medis</CardTitle>
            <CardDescription>Input SOAP, resep obat, dan hasil pemeriksaan penunjang.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/rekam-medis">
              <Button variant="ghost" className="p-0 hover:bg-transparent hover:text-primary transition-all group-hover:gap-3 gap-2">
                E-Medical Record <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Status Klinik Real-time</CardTitle>
              <Activity className="h-4 w-4 text-emerald-500 animate-pulse" />
            </div>
            <CardDescription>Kondisi operasional saat ini di seluruh poli.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b">
              <span className="text-sm font-medium text-muted-foreground">Total Pasien Terdaftar</span>
              <Badge variant="secondary" className="font-bold">{patientCount || 0} Pasien</Badge>
            </div>
            <div className="flex items-center justify-between py-3 border-b">
              <span className="text-sm font-medium text-muted-foreground">Janji Temu Mendatang</span>
              <span className="text-sm font-bold">{appointmentCount || 0} Jadwal</span>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="text-sm font-medium text-muted-foreground">Status Sistem</span>
              <span className="text-sm font-bold text-emerald-600 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" /> Online & Sinkron
              </span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-slate-900 text-white border-none shadow-xl flex flex-col justify-between">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Ringkasan Finansial</CardTitle>
              <DollarSign className="h-4 w-4 opacity-70" />
            </div>
            <CardDescription className="text-slate-400">Total pendapatan yang tercatat di sistem.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-1 mb-8">
              <p className="text-4xl font-bold">Rp {formatNumber(totalRevenue)}</p>
              <p className="text-xs opacity-50 uppercase font-bold tracking-wider">Total Revenue</p>
            </div>
            <Link href="/billing">
              <Button variant="secondary" className="w-full font-bold bg-white text-slate-900 hover:bg-slate-200">
                Kelola Tagihan & Invoice
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
