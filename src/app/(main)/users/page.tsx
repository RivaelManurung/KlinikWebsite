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
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { 
  Plus, 
  Search, 
  MoreHorizontal, 
  UserPlus, 
  ShieldCheck, 
  Mail, 
  Trash2, 
  UserCog,
  CheckCircle2,
  XCircle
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

const initialUsers = [
  { id: "USR-001", name: "dr. Rivael Manurung", email: "rivael@klinik.com", role: "Dokter", status: "Active", lastLogin: "2023-10-22 08:30" },
  { id: "USR-002", name: "Siska Putri", email: "siska@klinik.com", role: "Perawat", status: "Active", lastLogin: "2023-10-22 07:45" },
  { id: "USR-003", name: "Admin Utama", email: "admin@klinik.com", role: "Admin", status: "Active", lastLogin: "2023-10-22 09:15" },
  { id: "USR-004", name: "Budi Cahyadi", email: "budi@klinik.com", role: "Resepsionis", status: "Inactive", lastLogin: "2023-10-20 16:20" },
]

export default function UsersPage() {
  const [users, setUsers] = useState(initialUsers)
  const [searchTerm, setSearchTerm] = useState("")

  const handleDelete = (id: string, name: string) => {
    setUsers(users.filter(u => u.id !== id))
    toast.error(`Akses pengguna ${name} telah dicabut`)
  }

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success("Pengguna baru berhasil ditambahkan")
  }

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "Admin": return <Badge className="bg-slate-900 text-white border-none">{role}</Badge>
      case "Dokter": return <Badge variant="default">{role}</Badge>
      case "Perawat": return <Badge variant="secondary">{role}</Badge>
      case "Resepsionis": return <Badge variant="outline">{role}</Badge>
      default: return <Badge variant="outline">{role}</Badge>
    }
  }

  return (
    <div className="space-y-6 pb-10 font-sans">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-800 uppercase">Manajemen Tim</h1>
          <p className="text-muted-foreground font-medium">Kelola akses, peran, dan anggota tim klinik Anda.</p>
        </div>
        
        <Dialog>
          <DialogTrigger
            render={
              <Button className="flex items-center gap-2 bg-primary px-6 h-11 rounded-xl shadow-lg shadow-primary/20 hover:shadow-none transition-all">
                <UserPlus className="h-4 w-4" /> Tambah Anggota Tim
              </Button>
            }
          />
          <DialogContent className="sm:max-w-[480px] rounded-[2rem] border-none shadow-2xl">
            <form onSubmit={handleAddUser}>
              <DialogHeader>
                <DialogTitle className="text-2xl font-black tracking-tight uppercase">Registrasi User</DialogTitle>
                <DialogDescription className="font-medium">
                  Berikan akses sistem kepada anggota tim baru.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-6 py-6">
                <div className="grid gap-2">
                  <Label htmlFor="name" className="font-bold text-xs uppercase tracking-widest text-slate-500">Nama Lengkap</Label>
                  <Input id="name" placeholder="Contoh: dr. Ahmad" className="h-12 rounded-xl bg-slate-50 border-slate-100 focus:bg-white" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email" className="font-bold text-xs uppercase tracking-widest text-slate-500">Email Akun</Label>
                  <Input id="email" type="email" placeholder="email@klinik.com" className="h-12 rounded-xl bg-slate-50 border-slate-100 focus:bg-white" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="role" className="font-bold text-xs uppercase tracking-widest text-slate-500">Peran / Role</Label>
                  <Select>
                    <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-slate-100">
                      <SelectValue placeholder="Pilih Peran" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-slate-100">
                      <SelectItem value="admin">Admin</SelectItem>
                      <SelectItem value="dokter">Dokter</SelectItem>
                      <SelectItem value="perawat">Perawat</SelectItem>
                      <SelectItem value="resepsionis">Resepsionis</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" className="w-full h-12 rounded-xl font-bold uppercase tracking-widest">Simpan Pengguna</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Cari nama, email atau ID pengguna..." 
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
              <TableHead className="w-[120px] font-black text-slate-500 uppercase text-[10px] tracking-widest pl-8">User ID</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Anggota Tim</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Role</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Status</TableHead>
              <TableHead className="font-black text-slate-500 uppercase text-[10px] tracking-widest">Login Terakhir</TableHead>
              <TableHead className="text-right font-black text-slate-500 uppercase text-[10px] tracking-widest pr-8">Opsi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.filter(u => 
              u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
              u.email.toLowerCase().includes(searchTerm.toLowerCase())
            ).map((user) => (
              <TableRow key={user.id} className="hover:bg-slate-50/50 transition-colors border-slate-50">
                <TableCell className="font-mono text-xs font-bold text-slate-400 pl-8">{user.id}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-4 py-2">
                    <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-primary font-black text-xs border border-white shadow-sm">
                      {user.name.charAt(0)}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-black text-slate-800 leading-none mb-1">{user.name}</span>
                      <span className="text-xs font-medium text-slate-400">{user.email}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  {getRoleBadge(user.role)}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {user.status === "Active" ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <XCircle className="h-4 w-4 text-slate-300" />
                    )}
                    <span className={`text-xs font-bold ${user.status === "Active" ? "text-emerald-600" : "text-slate-400"}`}>
                      {user.status}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-xs font-bold text-slate-500">
                  {user.lastLogin}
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
                    <DropdownMenuContent align="end" className="rounded-2xl border-slate-100 shadow-2xl p-2 w-48">
                      <DropdownMenuGroup>
                        <DropdownMenuLabel className="text-[10px] font-black uppercase text-slate-400 tracking-widest px-3 py-2">Kontrol Akun</DropdownMenuLabel>
                        <DropdownMenuItem className="flex items-center gap-3 rounded-xl py-2.5 px-3 focus:bg-slate-50">
                          <UserCog className="h-4 w-4 text-slate-500" /> 
                          <span className="font-bold text-slate-700">Edit Profil</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="flex items-center gap-3 rounded-xl py-2.5 px-3 focus:bg-slate-50">
                          <ShieldCheck className="h-4 w-4 text-slate-500" /> 
                          <span className="font-bold text-slate-700">Ubah Role</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="flex items-center gap-3 rounded-xl py-2.5 px-3 focus:bg-slate-50">
                          <Mail className="h-4 w-4 text-slate-500" /> 
                          <span className="font-bold text-slate-700">Kirim Email</span>
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                      <DropdownMenuSeparator className="bg-slate-50 mx-2 my-2" />
                      <DropdownMenuItem 
                        className="flex items-center gap-3 text-destructive rounded-xl py-2.5 px-3 focus:bg-rose-50 focus:text-destructive"
                        onClick={() => handleDelete(user.id, user.name)}
                      >
                        <Trash2 className="h-4 w-4" /> 
                        <span className="font-black">Cabut Akses</span>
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
