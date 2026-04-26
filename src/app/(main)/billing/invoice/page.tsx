"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Printer, Download } from "lucide-react"
import { Input } from "@/components/ui/input"

const invoices = [
  { id: "INV-001", patient: "Budi Santoso", date: "2023-10-22", amount: "Rp 150.000", status: "Terbayar" },
  { id: "INV-002", patient: "Siti Aminah", date: "2023-10-22", amount: "Rp 450.000", status: "Belum Bayar" },
]

export default function InvoicePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Daftar Invoice</h1>
        <p className="text-muted-foreground">Arsip semua tagihan layanan klinik.</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Cari No. Invoice..." className="pl-10" />
        </div>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>No. Invoice</TableHead>
              <TableHead>Nama Pasien</TableHead>
              <TableHead>Tanggal</TableHead>
              <TableHead>Total Tagihan</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((inv, i) => (
              <TableRow key={i}>
                <TableCell className="font-bold">{inv.id}</TableCell>
                <TableCell className="font-medium">{inv.patient}</TableCell>
                <TableCell>{inv.date}</TableCell>
                <TableCell>{inv.amount}</TableCell>
                <TableCell>
                  <Badge variant={inv.status === "Terbayar" ? "default" : "destructive"}>
                    {inv.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon"><Printer className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon"><Download className="h-4 w-4" /></Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
