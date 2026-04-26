"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Search, Download, FileText } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const labResults = [
  { id: "LAB-101", patient: "Budi Santoso", test: "Cek Kolesterol", date: "2023-10-20", result: "210 mg/dL", note: "Tinggi" },
  { id: "LAB-102", patient: "Siti Aminah", test: "Gula Darah Sewaktu", date: "2023-10-21", result: "145 mg/dL", note: "Normal" },
  { id: "LAB-103", patient: "Ani Wijaya", test: "Hemoglobin", date: "2023-10-22", result: "12.5 g/dL", note: "Normal" },
]

export default function LabResultsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Hasil Laboratorium</h1>
        <p className="text-muted-foreground">Monitor hasil pemeriksaan penunjang laboratorium pasien.</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Cari ID Lab atau Nama Pasien..." className="pl-10" />
        </div>
        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" /> Download Laporan
        </Button>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID Lab</TableHead>
              <TableHead>Pasien</TableHead>
              <TableHead>Jenis Pemeriksaan</TableHead>
              <TableHead>Hasil</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Dokumen</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {labResults.map((item, i) => (
              <TableRow key={i}>
                <TableCell className="font-medium">{item.id}</TableCell>
                <TableCell>{item.patient}</TableCell>
                <TableCell>{item.test}</TableCell>
                <TableCell>{item.result}</TableCell>
                <TableCell>
                  <Badge variant={item.note === "Tinggi" ? "destructive" : "default"}>
                    {item.note}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">
                    <FileText className="h-4 w-4 mr-2" /> Lihat PDF
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
