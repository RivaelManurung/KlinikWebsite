"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"

const history = [
  { patient: "Budi Santoso", disease: "Hipertensi", onset: "2020", status: "Kronis" },
  { patient: "Siti Aminah", disease: "Diabetes Melitus Type 2", onset: "2022", status: "Terkontrol" },
  { patient: "Rudi Hermawan", disease: "Asma", onset: "2015", status: "Intermiten" },
  { patient: "Ani Wijaya", disease: "Gastritis", onset: "2023", status: "Akut" },
]

export default function DiseaseHistoryPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Riwayat Penyakit</h1>
        <p className="text-muted-foreground">Database penyakit penyerta dan riwayat medis pasien.</p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Cari pasien atau penyakit..." className="pl-10" />
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nama Pasien</TableHead>
              <TableHead>Diagnosa Penyakit</TableHead>
              <TableHead>Tahun Onset</TableHead>
              <TableHead>Status Saat Ini</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {history.map((item, i) => (
              <TableRow key={i}>
                <TableCell className="font-medium">{item.patient}</TableCell>
                <TableCell>{item.disease}</TableCell>
                <TableCell>{item.onset}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{item.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
