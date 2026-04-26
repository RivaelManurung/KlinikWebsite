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
import { Badge } from "@/components/ui/badge"
import { 
  Search, 
  Plus, 
  MoreHorizontal, 
  Trash2,
  Filter,
  Download,
  CreditCard,
  Printer,
  FileCheck,
  Banknote,
  Receipt,
  FileX,
  Loader2
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { toast } from "sonner"
import { formatNumber } from "@/lib/utils"
import { addBilling, updateBillingStatus, deleteBilling } from "./actions"

export default function BillingClient({ initialInvoices, patients }: { initialInvoices: any[], patients: any[] }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [isAdding, setIsAdding] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleDelete = async (id: string) => {
    try {
      await deleteBilling(id)
      toast.error(`Invoice ${id} telah dibatalkan`)
    } catch (error: any) {
      toast.error(`Gagal membatalkan: ${error.message}`)
    }
  }

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      await updateBillingStatus(id, newStatus)
      toast.success(`Status invoice diperbarui menjadi ${newStatus}`)
    } catch (error: any) {
      toast.error(`Gagal update status: ${error.message}`)
    }
  }

  const handleFormAction = async (formData: FormData) => {
    try {
      setIsAdding(true)
      await addBilling(formData)
      toast.success("Tagihan berhasil diterbitkan")
      setIsDialogOpen(false)
    } catch (error: any) {
      toast.error(`Gagal menerbitkan: ${error.message}`)
    } finally {
      setIsAdding(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Billing & Invoice</h1>
        <p className="text-muted-foreground">Rekonsiliasi transaksi, pembayaran pasien, dan klaim asuransi.</p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Cari invoice atau nama pasien..." 
            className="pl-10" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" /> Filter
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" /> Export
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger render={
              <Button>
                <Plus className="h-4 w-4 mr-2" /> Tagihan Baru
              </Button>
            } />
            <DialogContent className="sm:max-w-[500px]">
              <form action={handleFormAction}>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <Receipt className="h-5 w-5 text-primary" /> Buat Tagihan Baru
                  </DialogTitle>
                  <DialogDescription>
                    Masukkan data tagihan untuk layanan medis pasien.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="patient_id">Pilih Pasien</Label>
                    <Select name="patient_id" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Cari nama pasien..." />
                      </SelectTrigger>
                      <SelectContent>
                        {patients.map(p => (
                          <SelectItem key={p.id} value={p.id}>{p.nama_pasien}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="grid gap-2">
                    <Label htmlFor="amount">Jumlah Tagihan (Rp)</Label>
                    <Input id="amount" name="amount" type="number" placeholder="0" required />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="method">Metode Pembayaran</Label>
                    <Select name="method" defaultValue="Tunai">
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih Metode" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Tunai">Tunai</SelectItem>
                        <SelectItem value="Transfer">Transfer Bank</SelectItem>
                        <SelectItem value="BPJS">Klaim BPJS</SelectItem>
                        <SelectItem value="Asuransi">Asuransi Swasta</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" className="w-full" disabled={isAdding}>
                    {isAdding ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Terbitkan & Cetak Invoice"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[140px] pl-8">No. Invoice</TableHead>
              <TableHead>Data Transaksi</TableHead>
              <TableHead>Metode</TableHead>
              <TableHead className="text-right">Total Tagihan</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right pr-8">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {initialInvoices.filter(i => 
              i.pasien?.nama_pasien?.toLowerCase().includes(searchTerm.toLowerCase()) || 
              i.id.toLowerCase().includes(searchTerm.toLowerCase())
            ).map((inv) => (
              <TableRow key={inv.id}>
                <TableCell className="font-medium text-xs text-muted-foreground pl-8">
                  #{inv.id.substring(0, 8)}
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-bold text-foreground">{inv.pasien?.nama_pasien}</span>
                    <span className="text-xs text-muted-foreground">{inv.date}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <CreditCard className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-bold text-foreground">{inv.method}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <span className="text-base font-bold text-primary tabular-nums">
                    Rp {formatNumber(inv.amount)}
                  </span>
                </TableCell>
                <TableCell>
                  <Badge 
                    className={`border-none ${
                      inv.status === "Lunas" ? "bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20" : 
                      "bg-amber-500/10 text-amber-600 hover:bg-amber-500/20"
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
                      <DropdownMenuLabel>Kontrol Invoice</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => toast.info(`Mencetak struk ${inv.id}`)}>
                        <Printer className="h-4 w-4 mr-2" /> Cetak Struk
                      </DropdownMenuItem>
                      {inv.status !== "Lunas" && (
                        <DropdownMenuItem className="text-emerald-600 focus:text-emerald-700 focus:bg-emerald-50" onClick={() => handleStatusChange(inv.id, "Lunas")}>
                          <FileCheck className="h-4 w-4 mr-2" /> Konfirmasi Lunas
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem>
                        <Banknote className="h-4 w-4 mr-2" /> Ubah Metode
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem 
                        className="text-destructive focus:text-destructive"
                        onClick={() => handleDelete(inv.id)}
                      >
                        <FileX className="h-4 w-4 mr-2" /> Batalkan
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
            {initialInvoices.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                  Tidak ada data billing.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
