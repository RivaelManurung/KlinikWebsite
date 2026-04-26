"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { ShieldCheck, Plus, Search, Filter, MoreHorizontal, CheckCircle2, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const initialClaims = [
  { id: "CLM-01", patient: "Siti Aminah", provider: "BPJS Kesehatan", amount: "Rp 350.000", status: "Klaim Disetujui", date: "2023-10-22" },
  { id: "CLM-02", patient: "Ani Wijaya", provider: "Mandiri Inhealth", amount: "Rp 1.200.000", status: "Menunggu Verifikasi", date: "2023-10-21" },
  { id: "CLM-03", patient: "Rudi Hermawan", provider: "Manulife", amount: "Rp 850.000", status: "Sedang Diproses", date: "2023-10-20" },
]

export default function InsurancePage() {
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 border border-emerald-500/20">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Asuransi / BPJS</h1>
            <p className="text-muted-foreground">Manajemen klaim dan verifikasi asuransi pasien.</p>
          </div>
        </div>
        <Button className="bg-emerald-600 hover:bg-emerald-700">
          <Plus className="h-4 w-4 mr-2" /> Ajukan Klaim Baru
        </Button>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Cari ID klaim atau nama pasien..." 
            className="pl-10" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline">
          <Filter className="h-4 w-4 mr-2" /> Filter Provider
        </Button>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[150px] pl-8">ID Klaim</TableHead>
              <TableHead>Nama Pasien</TableHead>
              <TableHead>Provider</TableHead>
              <TableHead>Tanggal Pengajuan</TableHead>
              <TableHead>Jumlah Klaim</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right pr-8">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {initialClaims.filter(c => 
              c.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
              c.patient.toLowerCase().includes(searchTerm.toLowerCase())
            ).map((c, i) => (
              <TableRow key={i}>
                <TableCell className="font-bold pl-8 text-emerald-600">{c.id}</TableCell>
                <TableCell>
                   <span className="font-bold">{c.patient}</span>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="font-medium">{c.provider}</Badge>
                </TableCell>
                <TableCell className="text-muted-foreground text-xs">{c.date}</TableCell>
                <TableCell className="font-bold">{c.amount}</TableCell>
                <TableCell>
                  <Badge 
                    className={`border-none ${
                      c.status === "Klaim Disetujui" ? "bg-emerald-500/20 text-emerald-600" : 
                      c.status === "Menunggu Verifikasi" ? "bg-amber-500/20 text-amber-600" : 
                      "bg-blue-500/20 text-blue-600"
                    }`}
                  >
                    <span className="flex items-center gap-1">
                      {c.status === "Klaim Disetujui" ? <CheckCircle2 className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                      {c.status}
                    </span>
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
                      <DropdownMenuLabel>Opsi Klaim</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>Cek Detail Verifikasi</DropdownMenuItem>
                      <DropdownMenuItem>Hubungi Provider</DropdownMenuItem>
                      <DropdownMenuItem className="text-rose-600">Batalkan Klaim</DropdownMenuItem>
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
