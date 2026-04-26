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
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Plus, 
  Search, 
  FileText, 
  Edit, 
  Trash2, 
  MoreHorizontal, 
  User, 
  Activity, 
  Stethoscope, 
  ClipboardList,
  Eye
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
import { Textarea } from "@/components/ui/textarea"

const initialRecords = [
  { id: "RM-001", patient: "Budi Santoso", date: "2023-10-22", doctor: "dr. Andi", diagnosis: "Hipertensi Grade II", status: "Terverifikasi" },
  { id: "RM-002", patient: "Siti Aminah", date: "2023-10-22", doctor: "drg. Maya", diagnosis: "Pulpitis Irreversibel", status: "Terverifikasi" },
  { id: "RM-003", patient: "Rudi Hermawan", date: "2023-10-21", doctor: "dr. Andi", diagnosis: "Gastritis Akut", status: "Terverifikasi" },
  { id: "RM-004", patient: "Ani Wijaya", date: "2023-10-21", doctor: "dr. Sarah", diagnosis: "G2P1A0 - Kontrol Rutin", status: "Terverifikasi" },
]

export default function MedicalRecordsPage() {
  const [records, setRecords] = useState(initialRecords)
  const [searchTerm, setSearchTerm] = useState("")

  const handleDelete = (id: string) => {
    setRecords(records.filter(r => r.id !== id))
    toast.error(`Rekam medis ${id} telah dihapus`)
  }

  return (
    <div className="space-y-6 pb-10 font-sans">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-800 uppercase">E-Medical Record</h1>
          <p className="text-muted-foreground font-medium">Data rekam medis elektronik pasien terintegrasi secara aman.</p>
        </div>
        <Dialog>
          <DialogTrigger
            render={
              <Button className="flex items-center gap-2 bg-primary px-6 h-11 rounded-xl shadow-lg shadow-primary/20 hover:shadow-none transition-all">
                <Plus className="h-4 w-4" /> Entry Rekam Medis Baru
              </Button>
            }
          />
          <DialogContent className="sm:max-w-[600px] rounded-[2rem] border-none shadow-2xl p-0 overflow-hidden">
             <div className="bg-slate-900 p-8 text-white">
                <h2 className="text-2xl font-black tracking-tight uppercase flex items-center gap-3">
                  <ClipboardList className="h-6 w-6 text-primary" /> Soap Entry
                </h2>
                <p className="text-slate-400 font-medium text-sm mt-1">Input Subjective, Objective, Assessment, Plan.</p>
             </div>
             <div className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Pasien</Label>
                    <Select>
                      <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-slate-100">
                        <SelectValue placeholder="Pilih Pasien" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl">
                        <SelectItem value="px1">Budi Santoso</SelectItem>
                        <SelectItem value="px2">Siti Aminah</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Dokter Pemeriksa</Label>
                    <Select>
                      <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-slate-100">
                        <SelectValue placeholder="Pilih Dokter" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl">
                        <SelectItem value="dr1">dr. Andi</SelectItem>
                        <SelectItem value="dr2">dr. Sarah</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Subjective & Objective</Label>
                  <Textarea placeholder="Keluhan pasien dan hasil observasi fisik..." className="rounded-xl bg-slate-50 border-slate-100 min-h-[100px]" />
                </div>

                <div className="grid gap-2">
                  <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Assessment (Diagnosis)</Label>
                  <Input placeholder="ICD-10 Code atau Deskripsi Penyakit" className="h-12 rounded-xl bg-slate-50 border-slate-100" />
                </div>

                <div className="grid gap-2">
                  <Label className="font-bold text-xs uppercase tracking-widest text-slate-500">Plan (Terapi & Tindakan)</Label>
                  <Textarea placeholder="Rencana pengobatan, resep, atau rujukan..." className="rounded-xl bg-slate-50 border-slate-100 min-h-[100px]" />
                </div>
             </div>
             <div className="p-8 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
                <Button variant="ghost" className="rounded-xl font-bold uppercase tracking-widest">Batal</Button>
                <Button className="rounded-xl font-bold uppercase tracking-widest px-8" onClick={() => toast.success("Rekam medis berhasil disimpan")}>Simpan Rekam Medis</Button>
             </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Cari ID rekam medis, nama pasien, atau diagnosis..." 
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
              <TableHead className="w-[140px] font-black text-slate-500 uppercase text-[10px] tracking-widest pl-8">No. RM</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Data Pasien</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Diagnosis Utama</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Pemeriksa</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Status</TableHead>
              <TableHead className="text-right font-black text-slate-500 uppercase text-[10px] tracking-widest pr-8">Opsi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {records.filter(r => 
              r.patient.toLowerCase().includes(searchTerm.toLowerCase()) || 
              r.diagnosis.toLowerCase().includes(searchTerm.toLowerCase()) ||
              r.id.toLowerCase().includes(searchTerm.toLowerCase())
            ).map((record) => (
              <TableRow key={record.id} className="hover:bg-slate-50/50 transition-colors border-slate-50">
                <TableCell className="font-mono text-xs font-black text-slate-950 pl-8">{record.id}</TableCell>
                <TableCell>
                  <div className="flex flex-col py-2">
                    <span className="font-black text-slate-800 leading-none mb-1">{record.patient}</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{record.date}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-lg bg-rose-50 flex items-center justify-center">
                      <Activity className="h-4 w-4 text-rose-500" />
                    </div>
                    <span className="text-sm font-black text-slate-700">{record.diagnosis}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-blue-50 flex items-center justify-center border border-blue-100">
                      <Stethoscope className="h-4 w-4 text-blue-500" />
                    </div>
                    <span className="text-xs font-bold text-slate-600">{record.doctor}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge 
                    className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-none font-black text-[10px] uppercase tracking-widest px-3 py-1"
                  >
                    {record.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right pr-8">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <Button variant="ghost" className="h-9 w-9 p-0 rounded-full hover:bg-slate-100 transition-all">
                          <MoreHorizontal className="h-4 w-4 text-slate-400" />
                        </Button>
                      }
                    />
                    <DropdownMenuContent align="end" className="rounded-2xl border-slate-100 shadow-2xl p-2 w-52">
                      <DropdownMenuGroup>
                        <DropdownMenuLabel className="text-[10px] font-black uppercase text-slate-400 tracking-widest px-3 py-2">Kontrol Rekam Medis</DropdownMenuLabel>
                        <DropdownMenuItem className="flex items-center gap-3 rounded-xl py-2.5 px-3 focus:bg-slate-50">
                          <Eye className="h-4 w-4 text-slate-500" /> 
                          <span className="font-bold text-slate-700">Lihat Full SOAP</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="flex items-center gap-3 rounded-xl py-2.5 px-3 focus:bg-slate-50">
                          <Edit className="h-4 w-4 text-slate-500" /> 
                          <span className="font-bold text-slate-700">Edit Catatan</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="flex items-center gap-3 rounded-xl py-2.5 px-3 focus:bg-slate-50">
                          <FileText className="h-4 w-4 text-slate-500" /> 
                          <span className="font-bold text-slate-700">Cetak Resume Medis</span>
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                      <DropdownMenuSeparator className="bg-slate-50 mx-2 my-2" />
                      <DropdownMenuItem 
                        className="flex items-center gap-3 text-destructive rounded-xl py-2.5 px-3 focus:bg-rose-50 focus:text-destructive"
                        onClick={() => handleDelete(record.id)}
                      >
                        <Trash2 className="h-4 w-4" /> 
                        <span className="font-black">Hapus Data</span>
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
