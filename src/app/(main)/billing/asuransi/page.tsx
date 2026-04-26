"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { ShieldCheck, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

const claims = [
  { id: "CLM-01", patient: "Siti Aminah", provider: "BPJS Kesehatan", amount: "Rp 350.000", status: "Klaim Disetujui" },
  { id: "CLM-02", patient: "Ani Wijaya", provider: "Mandiri Inhealth", amount: "Rp 1.200.000", status: "Menunggu Verifikasi" },
]

export default function InsurancePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Asuransi / BPJS</h1>
            <p className="text-muted-foreground">Manajemen klaim dan verifikasi asuransi pasien.</p>
          </div>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" /> Ajukan Klaim
        </Button>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID Klaim</TableHead>
              <TableHead>Nama Pasien</TableHead>
              <TableHead>Provider</TableHead>
              <TableHead>Jumlah Klaim</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {claims.map((c, i) => (
              <TableRow key={i}>
                <TableCell className="font-bold">{c.id}</TableCell>
                <TableCell className="font-medium">{c.patient}</TableCell>
                <TableCell>{c.provider}</TableCell>
                <TableCell>{c.amount}</TableCell>
                <TableCell>
                  <Badge variant={c.status === "Klaim Disetujui" ? "default" : "secondary"}>
                    {c.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
