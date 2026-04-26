import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ChevronLeft, Save } from "lucide-react"
import Link from "next/link"

export default function NewPatientPage() {
  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-4">
        <Link href="/pasien">
          <Button variant="outline" size="icon">
            <ChevronLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Registrasi Pasien Baru</h1>
          <p className="text-muted-foreground">Lengkapi data di bawah untuk mendaftarkan pasien baru.</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Data Pribadi</CardTitle>
          <CardDescription>Informasi dasar mengenai identitas pasien.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nama Lengkap</Label>
              <Input id="name" placeholder="Contoh: Budi Santoso" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="nik">NIK (No. Kependudukan)</Label>
              <Input id="nik" placeholder="16 digit nomor NIK" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="birthplace">Tempat Lahir</Label>
              <Input id="birthplace" placeholder="Contoh: Jakarta" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="birthdate">Tanggal Lahir</Label>
              <Input id="birthdate" type="date" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="address">Alamat Lengkap</Label>
            <Input id="address" placeholder="Jalan, No. Rumah, RT/RW, Kelurahan" />
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-2">
              <Label htmlFor="phone">No. Telepon</Label>
              <Input id="phone" placeholder="08xxxxxxx" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="blood">Golongan Darah</Label>
              <Input id="blood" placeholder="A/B/AB/O" />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-4">
        <Link href="/pasien">
          <Button variant="outline">Batal</Button>
        </Link>
        <Button className="flex items-center gap-2">
          <Save className="h-4 w-4" /> Simpan Data Pasien
        </Button>
      </div>
    </div>
  )
}
