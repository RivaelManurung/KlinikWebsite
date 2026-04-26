"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Printer, Download, Filter, FileText, MoreHorizontal } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const initialInvoices = [
  { id: "INV-001", patient: "Budi Santoso", date: "2023-10-22", amount: "Rp 150.000", status: "Terbayar", method: "Tunai" },
  { id: "INV-002", patient: "Siti Aminah", date: "2023-10-22", amount: "Rp 450.000", status: "Belum Bayar", method: "-" },
  { id: "INV-003", patient: "Ani Wijaya", date: "2023-10-21", amount: "Rp 1.200.000", status: "Terbayar", method: "Transfer" },
]

export default function InvoicePage() {
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
            <FileText className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Daftar Invoice</h1>
            <p className="text-muted-foreground">Arsip semua tagihan layanan klinik.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" /> Export PDF
          </Button>
          <Button>
            <Printer className="h-4 w-4 mr-2" /> Cetak Laporan
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Cari No. Invoice atau nama pasien..." 
            className="pl-10" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline">
          <Filter className="h-4 w-4 mr-2" /> Filter Status
        </Button>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[150px] pl-8">No. Invoice</TableHead>
              <TableHead>Nama Pasien</TableHead>
              <TableHead>Tanggal</TableHead>
              <TableHead>Metode</TableHead>
              <TableHead>Total Tagihan</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right pr-8">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {initialInvoices.filter(inv => 
              inv.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
              inv.patient.toLowerCase().includes(searchTerm.toLowerCase())
            ).map((inv, i) => (
              <TableRow key={i}>
                <TableCell className="font-bold pl-8 text-primary">{inv.id}</TableCell>
                <TableCell>
                   <span className="font-bold">{inv.patient}</span>
                </TableCell>
                <TableCell className="text-muted-foreground">{inv.date}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="font-medium">{inv.method}</Badge>
                </TableCell>
                <TableCell className="font-bold">{inv.amount}</TableCell>
                <TableCell>
                  <Badge 
                    className={`border-none ${
                      inv.status === "Terbayar" ? "bg-emerald-500/20 text-emerald-600 hover:bg-emerald-500/30" : "bg-rose-500/20 text-rose-600 hover:bg-rose-500/30"
                    }`}
                  >
                    {inv.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right pr-8">
                  <DropdownMenu>
                    <DropdownMenuTrigger render={
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    } />
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Opsi Invoice</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <Printer className="h-4 w-4 mr-2" /> Cetak Ulang
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Download className="h-4 w-4 mr-2" /> Simpan PDF
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
