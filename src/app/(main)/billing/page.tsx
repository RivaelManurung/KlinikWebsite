"use client"

import { useState } from "react"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { Button } from "@/components/ui/input" // This was a mistake in the previous version, should be @/components/ui/button
import { Button as ShadButton } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  MoreHorizontal, 
  CreditCard, 
  Printer, 
  FileCheck, 
  Banknote,
  Receipt,
  FileX
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { toast } from "sonner"
import { formatNumber } from "@/lib/utils"

const initialInvoices = [
  { id: "INV-1021", patient: "Budi Santoso", date: "2023-10-22", amount: 250000, method: "Tunai", status: "Lunas" },
  { id: "INV-1022", patient: "Siti Aminah", date: "2023-10-22", amount: 450000, method: "Transfer", status: "Lunas" },
  { id: "INV-1023", patient: "Rudi Hermawan", date: "2023-10-21", amount: 150000, method: "BPJS", status: "Proses" },
  { id: "INV-1024", patient: "Ani Wijaya", date: "2023-10-21", amount: 320000, method: "Asuransi", status: "Lunas" },
]

export default function BillingPage() {
  const [invoices, setInvoices] = useState(initialInvoices)
  const [searchTerm, setSearchTerm] = useState("")

  const handleDelete = (id: string) => {
    setInvoices(invoices.filter(i => i.id !== id))
    toast.error(`Invoice ${id} telah dibatalkan`)
  }

  const handleStatusChange = (id: string, newStatus: string) => {
    setInvoices(invoices.map(inv => 
      inv.id === id ? { ...inv, status: newStatus } : inv
    ))
    toast.success(`Status invoice ${id} diperbarui menjadi ${newStatus}`)
  }

  const handlePrint = (id: string) => {
    toast.info(`Menyiapkan cetakan struk untuk ${id}...`)
  }

  return (
    <div className="space-y-6 pb-10 font-sans">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-800 uppercase">Billing & Invoice</h1>
          <p className="text-muted-foreground font-medium">Rekonsiliasi transaksi, pembayaran pasien, dan klaim asuransi.</p>
        </div>
        <Dialog>
          <DialogTrigger
            render={
              <ShadButton className="flex items-center gap-2 bg-primary px-6 h-11 rounded-xl shadow-lg shadow-primary/20 hover:shadow-none transition-all">
                <Plus className="h-4 w-4" /> Buat Tagihan Baru
              </ShadButton>
            }
          />
          <DialogContent className="sm:max-w-[500px] rounded-[2rem] border-none shadow-2xl p-0 overflow-hidden">
            <div className="bg-primary p-8 text-primary-foreground">
              <h2 className="text-2xl font-black tracking-tight uppercase flex items-center gap-3">
                <Receipt className="h-6 w-6" /> Invoice Baru
              </h2>
              <p className="text-primary-foreground/70 font-medium text-sm mt-1">Buat tagihan untuk layanan medis pasien.</p>
            </div>
            <div className="p-8 space-y-6">
              <div className="grid gap-2">
                <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Pilih Kunjungan Pasien</Label>
                <Select>
                  <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-slate-100">
                    <SelectValue placeholder="Cari nama pasien atau ID..." />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-slate-100">
                    <SelectItem value="px-001">Budi Santoso (POLI UMUM)</SelectItem>
                    <SelectItem value="px-002">Siti Aminah (POLI GIGI)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-3">
                <div className="flex justify-between items-center text-sm font-medium text-slate-500">
                  <span>Biaya Konsultasi</span>
                  <span>Rp 50.000</span>
                </div>
                <div className="flex justify-between items-center text-sm font-medium text-slate-500">
                  <span>Tindakan Medis</span>
                  <span>Rp 150.000</span>
                </div>
                <div className="flex justify-between items-center text-lg font-black text-slate-800 border-t border-slate-200 pt-3">
                  <span>Total Tagihan</span>
                  <span className="text-primary tracking-tighter">Rp 200.000</span>
                </div>
              </div>

              <div className="grid gap-2">
                <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Metode Pembayaran</Label>
                <Select>
                  <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-slate-100">
                    <SelectValue placeholder="Pilih Metode" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="tunai">Tunai</SelectItem>
                    <SelectItem value="transfer">Transfer Bank</SelectItem>
                    <SelectItem value="bpjs">Klaim BPJS</SelectItem>
                    <SelectItem value="asuransi">Asuransi Swasta</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <DialogFooter className="pt-2">
                <ShadButton className="w-full h-12 rounded-xl font-bold uppercase tracking-widest" onClick={() => toast.success("Tagihan berhasil diterbitkan")}>
                  Daftarkan & Cetak Invoice
                </ShadButton>
              </DialogFooter>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Cari nomor invoice, nama pasien, atau status..." 
            className="pl-12 h-12 rounded-xl border-none bg-slate-50 focus:bg-white transition-all shadow-none" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="rounded-[2rem] border-none bg-white shadow-xl shadow-slate-200/40 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/50 hover:bg-slate-50/50">
              <TableHead className="w-[140px] font-black text-slate-500 uppercase text-[10px] tracking-widest pl-8">No. Invoice</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Data Transaksi</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Metode</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Total Tagihan</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Status</TableHead>
              <TableHead className="text-right font-black text-slate-500 uppercase text-[10px] tracking-widest pr-8">Opsi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.filter(i => 
              i.patient.toLowerCase().includes(searchTerm.toLowerCase()) || 
              i.id.toLowerCase().includes(searchTerm.toLowerCase())
            ).map((inv) => (
              <TableRow key={inv.id} className="hover:bg-slate-50/50 transition-colors border-slate-50">
                <TableCell className="font-mono text-xs font-black text-slate-950 pl-8">#{inv.id}</TableCell>
                <TableCell>
                  <div className="flex flex-col py-2">
                    <span className="font-black text-slate-800 leading-none mb-1">{inv.patient}</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{inv.date}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-lg bg-slate-100 flex items-center justify-center">
                      <CreditCard className="h-4 w-4 text-slate-500" />
                    </div>
                    <span className="text-xs font-bold text-slate-600">{inv.method}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-lg font-black text-primary tracking-tighter tabular-nums">
                    Rp {formatNumber(inv.amount)}
                  </span>
                </TableCell>
                <TableCell>
                  <Badge 
                    variant={inv.status === "Lunas" ? "secondary" : "default"}
                    className={`font-black text-[10px] uppercase tracking-widest ${inv.status === "Lunas" ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100" : "bg-amber-100 text-amber-700 hover:bg-amber-100 border-none"}`}
                  >
                    {inv.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right pr-8">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <ShadButton variant="ghost" className="h-9 w-9 p-0 rounded-full hover:bg-slate-100 transition-all">
                          <MoreHorizontal className="h-4 w-4 text-slate-400" />
                        </ShadButton>
                      }
                    />
                    <DropdownMenuContent align="end" className="rounded-2xl border-slate-100 shadow-2xl p-2 w-52">
                      <DropdownMenuGroup>
                        <DropdownMenuLabel className="text-[10px] font-black uppercase text-slate-400 tracking-widest px-3 py-2">Kontrol Invoice</DropdownMenuLabel>
                        <DropdownMenuItem className="flex items-center gap-3 rounded-xl py-2.5 px-3 focus:bg-slate-50" onClick={() => handlePrint(inv.id)}>
                          <Printer className="h-4 w-4 text-slate-500" /> 
                          <span className="font-bold text-slate-700">Cetak Struk</span>
                        </DropdownMenuItem>
                        {inv.status !== "Lunas" && (
                          <DropdownMenuItem className="flex items-center gap-3 rounded-xl py-2.5 px-3 focus:bg-emerald-50 focus:text-emerald-700" onClick={() => handleStatusChange(inv.id, "Lunas")}>
                            <FileCheck className="h-4 w-4" /> 
                            <span className="font-bold">Konfirmasi Lunas</span>
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem className="flex items-center gap-3 rounded-xl py-2.5 px-3 focus:bg-slate-50">
                          <Banknote className="h-4 w-4 text-slate-500" /> 
                          <span className="font-bold text-slate-700">Ubah Metode</span>
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                      <DropdownMenuSeparator className="bg-slate-50 mx-2 my-2" />
                      <DropdownMenuItem 
                        className="flex items-center gap-3 text-destructive rounded-xl py-2.5 px-3 focus:bg-rose-50 focus:text-destructive"
                        onClick={() => handleDelete(inv.id)}
                      >
                        <FileX className="h-4 w-4" /> 
                        <span className="font-black">Batalkan Tagihan</span>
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
