"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Pill, CheckCircle, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

const prescriptions = [
  { id: "RX-001", patient: "Budi Santoso", doctor: "dr. Andi", time: "09:00", status: "Siap Diambil" },
  { id: "RX-002", patient: "Rudi Hermawan", doctor: "dr. Andi", time: "09:45", status: "Diproses" },
  { id: "RX-003", patient: "Siti Aminah", doctor: "drg. Maya", time: "10:15", status: "Antri" },
]

export default function PrescriptionsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">E-Resep Masuk</h1>
          <p className="text-muted-foreground">Kelola resep elektronik dari poli.</p>
        </div>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID Resep</TableHead>
              <TableHead>Pasien</TableHead>
              <TableHead>Dokter</TableHead>
              <TableHead>Waktu Masuk</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {prescriptions.map((p, i) => (
              <TableRow key={i}>
                <TableCell className="font-bold">{p.id}</TableCell>
                <TableCell className="font-medium">{p.patient}</TableCell>
                <TableCell>{p.doctor}</TableCell>
                <TableCell>{p.time}</TableCell>
                <TableCell>
                  <Badge variant={p.status === "Siap Diambil" ? "default" : p.status === "Diproses" ? "outline" : "secondary"}>
                    {p.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button size="sm" variant={p.status === "Siap Diambil" ? "outline" : "default"}>
                    {p.status === "Siap Diambil" ? "Serahkan" : "Proses"}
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
