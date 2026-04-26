"use client"

import { Button } from "@/components/ui/button"
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { 
  Settings as SettingsIcon, 
  User, 
  Shield, 
  Bell, 
  Monitor, 
  Globe, 
  Save, 
  Building2,
  Clock,
  Palette
} from "lucide-react"
import { toast } from "sonner"

export default function SettingsPage() {
  const handleSave = () => {
    toast.success("Pengaturan berhasil disimpan")
  }

  return (
    <div className="space-y-6 pb-10 font-sans">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-800 uppercase">Konfigurasi Sistem</h1>
          <p className="text-muted-foreground font-medium">Sesuaikan identitas klinik, operasional, dan preferensi tampilan.</p>
        </div>
        <Button onClick={handleSave} className="flex items-center gap-2 bg-primary px-8 h-11 rounded-xl shadow-lg shadow-primary/20">
          <Save className="h-4 w-4" /> Simpan Semua Perubahan
        </Button>
      </div>

      <Tabs defaultValue="klinik" className="space-y-6">
        <TabsList className="bg-white border border-slate-100 p-1.5 h-14 rounded-2xl shadow-sm gap-2">
          <TabsTrigger value="klinik" className="rounded-xl px-6 font-bold uppercase text-[10px] tracking-widest data-[state=active]:bg-slate-900 data-[state=active]:text-white">
            <Building2 className="h-4 w-4 mr-2" /> Profil Klinik
          </TabsTrigger>
          <TabsTrigger value="operasional" className="rounded-xl px-6 font-bold uppercase text-[10px] tracking-widest data-[state=active]:bg-slate-900 data-[state=active]:text-white">
            <Clock className="h-4 w-4 mr-2" /> Operasional
          </TabsTrigger>
          <TabsTrigger value="display" className="rounded-xl px-6 font-bold uppercase text-[10px] tracking-widest data-[state=active]:bg-slate-900 data-[state=active]:text-white">
            <Monitor className="h-4 w-4 mr-2" /> Display Antrean
          </TabsTrigger>
          <TabsTrigger value="keamanan" className="rounded-xl px-6 font-bold uppercase text-[10px] tracking-widest data-[state=active]:bg-slate-900 data-[state=active]:text-white">
            <Shield className="h-4 w-4 mr-2" /> Keamanan
          </TabsTrigger>
        </TabsList>

        {/* KLINIK PROFILE */}
        <TabsContent value="klinik">
          <Card className="rounded-[2rem] border-none shadow-xl shadow-slate-200/40">
            <CardHeader className="p-8">
              <CardTitle className="text-xl font-black tracking-tight uppercase">Identitas Klinik Utama</CardTitle>
              <CardDescription className="font-medium text-slate-400">Informasi ini akan muncul pada invoice dan header laporan.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Nama Klinik</Label>
                  <Input defaultValue="Klinik Pratama Sehat Sejahtera" className="h-12 rounded-xl bg-slate-50 border-slate-100" />
                </div>
                <div className="space-y-2">
                  <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Nomor Izin Praktik</Label>
                  <Input defaultValue="SIP/123/KLINIK/2023" className="h-12 rounded-xl bg-slate-50 border-slate-100" />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Alamat Lengkap</Label>
                <Input defaultValue="Jl. Raya Utama No. 88, Jakarta Selatan" className="h-12 rounded-xl bg-slate-50 border-slate-100" />
              </div>
              <div className="grid grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Email Kontak</Label>
                  <Input defaultValue="info@kliniksehat.com" className="h-12 rounded-xl bg-slate-50 border-slate-100" />
                </div>
                <div className="space-y-2">
                  <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Nomor Telepon</Label>
                  <Input defaultValue="+62 21 555 0123" className="h-12 rounded-xl bg-slate-50 border-slate-100" />
                </div>
                <div className="space-y-2">
                  <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Website</Label>
                  <Input defaultValue="www.kliniksehat.com" className="h-12 rounded-xl bg-slate-50 border-slate-100" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* OPERASIONAL */}
        <TabsContent value="operasional">
          <Card className="rounded-[2rem] border-none shadow-xl shadow-slate-200/40">
            <CardHeader className="p-8">
              <CardTitle className="text-xl font-black tracking-tight uppercase">Jam Operasional & Kuota</CardTitle>
              <CardDescription className="font-medium text-slate-400">Atur batasan pendaftaran dan waktu buka klinik.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-8">
              <div className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="space-y-1">
                  <p className="font-black text-slate-800">Sistem Pendaftaran Online</p>
                  <p className="text-sm font-medium text-slate-400">Izinkan pasien mendaftar janji temu melalui portal publik.</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="grid grid-cols-2 gap-10">
                <div className="space-y-4">
                   <h3 className="font-black text-xs uppercase tracking-widest text-primary flex items-center gap-2">
                     <Clock className="h-4 w-4" /> Jam Kerja
                   </h3>
                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="font-bold text-xs text-slate-400 uppercase tracking-widest">Buka</Label>
                        <Input type="time" defaultValue="08:00" className="h-12 rounded-xl bg-slate-50 border-slate-100" />
                      </div>
                      <div className="space-y-2">
                        <Label className="font-bold text-xs text-slate-400 uppercase tracking-widest">Tutup</Label>
                        <Input type="time" defaultValue="20:00" className="h-12 rounded-xl bg-slate-50 border-slate-100" />
                      </div>
                   </div>
                </div>

                <div className="space-y-4">
                   <h3 className="font-black text-xs uppercase tracking-widest text-primary flex items-center gap-2">
                     <User className="h-4 w-4" /> Batasan Pasien
                   </h3>
                   <div className="space-y-2">
                      <Label className="font-bold text-xs text-slate-400 uppercase tracking-widest">Maksimal Antrean per Hari</Label>
                      <Input type="number" defaultValue="200" className="h-12 rounded-xl bg-slate-50 border-slate-100" />
                   </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* DISPLAY SETTINGS */}
        <TabsContent value="display">
          <Card className="rounded-[2rem] border-none shadow-xl shadow-slate-200/40">
            <CardHeader className="p-8">
              <CardTitle className="text-xl font-black tracking-tight uppercase">Pengaturan Monitor Display</CardTitle>
              <CardDescription className="font-medium text-slate-400">Konfigurasi tampilan antrean untuk TV di ruang tunggu.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-6">
              <div className="grid grid-cols-2 gap-10">
                <div className="space-y-6">
                   <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="font-black text-slate-800">Voice Call (Panggilan Suara)</p>
                        <p className="text-xs font-medium text-slate-400">Aktifkan suara otomatis saat memanggil nomor antrean.</p>
                      </div>
                      <Switch defaultChecked />
                   </div>
                   <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="font-black text-slate-800">Tampilkan Nama Pasien</p>
                        <p className="text-xs font-medium text-slate-400">Munculkan nama pasien di layar monitor display.</p>
                      </div>
                      <Switch />
                   </div>
                </div>

                <div className="space-y-4">
                   <Label className="font-bold text-xs uppercase tracking-widest text-slate-500 flex items-center gap-2">
                     <Palette className="h-4 w-4" /> Warna Tema Display
                   </Label>
                   <div className="flex gap-4">
                      <div className="h-12 w-12 rounded-xl bg-blue-600 border-4 border-slate-100 cursor-pointer shadow-lg shadow-blue-200" />
                      <div className="h-12 w-12 rounded-xl bg-emerald-600 border-4 border-white cursor-pointer" />
                      <div className="h-12 w-12 rounded-xl bg-rose-600 border-4 border-white cursor-pointer" />
                      <div className="h-12 w-12 rounded-xl bg-slate-900 border-4 border-white cursor-pointer" />
                   </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
