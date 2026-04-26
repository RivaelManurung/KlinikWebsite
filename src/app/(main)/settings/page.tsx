"use client"

import { Button } from "@/components/ui/button"
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { 
  User, 
  Shield, 
  Monitor, 
  Save, 
  Building2,
  Clock,
  Palette,
  Settings
} from "lucide-react"
import { toast } from "sonner"

export default function SettingsPage() {
  const handleSave = () => {
    toast.success("Pengaturan berhasil disimpan")
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
            <Settings className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Konfigurasi Sistem</h1>
            <p className="text-muted-foreground">Sesuaikan identitas klinik, operasional, dan preferensi tampilan.</p>
          </div>
        </div>
        <Button onClick={handleSave}>
          <Save className="h-4 w-4 mr-2" /> Simpan Semua Perubahan
        </Button>
      </div>

      <Tabs defaultValue="klinik" className="space-y-6">
        <div className="border-b">
          <TabsList className="h-12 bg-transparent p-0 gap-8">
            <TabsTrigger 
              value="klinik" 
              className="relative h-12 rounded-none border-b-2 border-transparent bg-transparent px-2 pb-3 pt-2 font-bold text-muted-foreground transition-none data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
            >
              <Building2 className="h-4 w-4 mr-2" /> Profil Klinik
            </TabsTrigger>
            <TabsTrigger 
              value="operasional" 
              className="relative h-12 rounded-none border-b-2 border-transparent bg-transparent px-2 pb-3 pt-2 font-bold text-muted-foreground transition-none data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
            >
              <Clock className="h-4 w-4 mr-2" /> Operasional
            </TabsTrigger>
            <TabsTrigger 
              value="display" 
              className="relative h-12 rounded-none border-b-2 border-transparent bg-transparent px-2 pb-3 pt-2 font-bold text-muted-foreground transition-none data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
            >
              <Monitor className="h-4 w-4 mr-2" /> Display
            </TabsTrigger>
            <TabsTrigger 
              value="keamanan" 
              className="relative h-12 rounded-none border-b-2 border-transparent bg-transparent px-2 pb-3 pt-2 font-bold text-muted-foreground transition-none data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
            >
              <Shield className="h-4 w-4 mr-2" /> Keamanan
            </TabsTrigger>
          </TabsList>
        </div>

        {/* KLINIK PROFILE */}
        <TabsContent value="klinik">
          <Card>
            <CardHeader>
              <CardTitle>Identitas Klinik Utama</CardTitle>
              <CardDescription>Informasi ini akan muncul pada invoice dan header laporan.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Nama Klinik</Label>
                  <Input defaultValue="Klinik Pratama Sehat Sejahtera" />
                </div>
                <div className="space-y-2">
                  <Label>Nomor Izin Praktik</Label>
                  <Input defaultValue="SIP/123/KLINIK/2023" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Alamat Lengkap</Label>
                <Input defaultValue="Jl. Raya Utama No. 88, Jakarta Selatan" />
              </div>
              <div className="grid grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label>Email Kontak</Label>
                  <Input defaultValue="info@kliniksehat.com" />
                </div>
                <div className="space-y-2">
                  <Label>Nomor Telepon</Label>
                  <Input defaultValue="+62 21 555 0123" />
                </div>
                <div className="space-y-2">
                  <Label>Website</Label>
                  <Input defaultValue="www.kliniksehat.com" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* OPERASIONAL */}
        <TabsContent value="operasional">
          <Card>
            <CardHeader>
              <CardTitle>Jam Operasional & Kuota</CardTitle>
              <CardDescription>Atur batasan pendaftaran dan waktu buka klinik.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-dashed">
                <div className="space-y-1">
                  <p className="font-bold">Sistem Pendaftaran Online</p>
                  <p className="text-xs text-muted-foreground">Izinkan pasien mendaftar janji temu melalui portal publik.</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="grid grid-cols-2 gap-10">
                <div className="space-y-4">
                   <h3 className="font-bold text-xs uppercase tracking-widest text-primary flex items-center gap-2">
                     <Clock className="h-4 w-4" /> Jam Kerja
                   </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Buka</Label>
                        <Input type="time" defaultValue="08:00" />
                      </div>
                      <div className="space-y-2">
                        <Label>Tutup</Label>
                        <Input type="time" defaultValue="20:00" />
                      </div>
                   </div>
                </div>

                <div className="space-y-4">
                   <h3 className="font-bold text-xs uppercase tracking-widest text-primary flex items-center gap-2">
                     <User className="h-4 w-4" /> Batasan Pasien
                   </h3>
                   <div className="space-y-2">
                      <Label>Maksimal Antrean per Hari</Label>
                      <Input type="number" defaultValue="200" />
                   </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* DISPLAY SETTINGS */}
        <TabsContent value="display">
          <Card>
            <CardHeader>
              <CardTitle>Pengaturan Monitor Display</CardTitle>
              <CardDescription>Konfigurasi tampilan antrean untuk TV di ruang tunggu.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-10">
                <div className="space-y-6">
                   <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="font-bold">Voice Call (Panggilan Suara)</p>
                        <p className="text-xs text-muted-foreground">Aktifkan suara otomatis saat memanggil nomor antrean.</p>
                      </div>
                      <Switch defaultChecked />
                   </div>
                   <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="font-bold">Tampilkan Nama Pasien</p>
                        <p className="text-xs text-muted-foreground">Munculkan nama pasien di layar monitor display.</p>
                      </div>
                      <Switch />
                   </div>
                </div>

                <div className="space-y-4">
                   <Label className="flex items-center gap-2">
                     <Palette className="h-4 w-4" /> Warna Tema Display
                   </Label>
                   <div className="flex gap-4">
                      <div className="h-10 w-10 rounded-lg bg-blue-600 border-2 border-background ring-2 ring-primary cursor-pointer" />
                      <div className="h-10 w-10 rounded-lg bg-emerald-600 border-2 border-background cursor-pointer" />
                      <div className="h-10 w-10 rounded-lg bg-rose-600 border-2 border-background cursor-pointer" />
                      <div className="h-10 w-10 rounded-lg bg-foreground border-2 border-background cursor-pointer" />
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
