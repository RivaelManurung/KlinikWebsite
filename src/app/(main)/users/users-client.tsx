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
  Search, 
  MoreHorizontal, 
  UserPlus, 
  ShieldCheck, 
  Mail, 
  Trash2, 
  UserCog,
  CheckCircle2,
  XCircle,
  Filter,
  Shield,
  Loader2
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
import { addProfile, deleteProfile } from "./actions"

export default function UsersClient({ initialProfiles }: { initialProfiles: any[] }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [isAdding, setIsAdding] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleAddUser = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    try {
      setIsAdding(true)
      const formData = new FormData(e.currentTarget)
      await addProfile(formData)
      toast.success("Pengguna baru berhasil ditambahkan")
      setIsDialogOpen(false)
    } catch (error: any) {
      toast.error(`Gagal menambah: ${error.message}`)
    } finally {
      setIsAdding(false)
    }
  }

  const handleDelete = async (id: string, name: string) => {
    try {
      await deleteProfile(id)
      toast.error(`Akses pengguna ${name} telah dicabut`)
    } catch (error: any) {
      toast.error(`Gagal menghapus: ${error.message}`)
    }
  }

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "Admin": return <Badge className="bg-primary text-primary-foreground border-none font-bold">{role}</Badge>
      case "Dokter": return <Badge variant="secondary" className="font-bold">{role}</Badge>
      case "Perawat": return <Badge variant="outline" className="font-bold">{role}</Badge>
      case "Resepsionis": return <Badge variant="outline" className="font-bold">{role}</Badge>
      default: return <Badge variant="outline">{role}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
            <Shield className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Manajemen Tim</h1>
            <p className="text-muted-foreground">Kelola akses, peran, dan anggota tim klinik Anda.</p>
          </div>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger render={
            <Button>
              <UserPlus className="h-4 w-4 mr-2" /> Tambah Anggota
            </Button>
          } />
          <DialogContent className="sm:max-w-[480px]">
            <form onSubmit={handleAddUser}>
              <DialogHeader>
                <DialogTitle>Registrasi User</DialogTitle>
                <DialogDescription>
                  Berikan akses sistem kepada anggota tim baru.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Nama Lengkap</Label>
                  <Input id="name" name="name" placeholder="Contoh: dr. Ahmad" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email Akun</Label>
                  <Input id="email" name="email" type="email" placeholder="email@klinik.com" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="role">Peran / Role</Label>
                  <Select name="role" defaultValue="Resepsionis">
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih Peran" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Admin">Admin</SelectItem>
                      <SelectItem value="Dokter">Dokter</SelectItem>
                      <SelectItem value="Perawat">Perawat</SelectItem>
                      <SelectItem value="Resepsionis">Resepsionis</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" disabled={isAdding} className="w-full">
                  {isAdding ? <Loader2 className="h-4 w-4 animate-spin" /> : "Simpan Pengguna"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Cari anggota tim..." 
            className="pl-10" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline">
          <Filter className="h-4 w-4 mr-2" /> Filter Role
        </Button>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[120px] pl-8">User ID</TableHead>
              <TableHead>Anggota Tim</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Login Terakhir</TableHead>
              <TableHead className="text-right pr-8">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {initialProfiles.filter(u => 
              u.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
              u.email?.toLowerCase().includes(searchTerm.toLowerCase())
            ).map((user) => (
              <TableRow key={user.id}>
                <TableCell className="font-mono text-[10px] font-bold text-muted-foreground pl-8">
                  {user.id.substring(0, 8)}...
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-primary font-bold text-xs border border-background shadow-sm">
                      {user.full_name?.charAt(0)}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-foreground leading-none">{user.full_name}</span>
                      <span className="text-[10px] text-muted-foreground mt-1">{user.email}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  {getRoleBadge(user.role)}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {user.status === "Active" ? (
                      <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                    ) : (
                      <XCircle className="h-3 w-3 text-muted-foreground" />
                    )}
                    <span className={`text-xs font-bold ${user.status === "Active" ? "text-emerald-600" : "text-muted-foreground"}`}>
                      {user.status}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-[10px] font-medium text-muted-foreground">
                  {user.last_login ? new Date(user.last_login).toLocaleString('id-ID') : '-'}
                </TableCell>
                <TableCell className="text-right pr-8">
                  <DropdownMenu>
                    <DropdownMenuTrigger render={
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    } />
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Kontrol Akun</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <UserCog className="h-4 w-4 mr-2" /> Edit Profil
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <ShieldCheck className="h-4 w-4 mr-2" /> Ubah Role
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Mail className="h-4 w-4 mr-2" /> Kirim Email
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem 
                        className="text-rose-600"
                        onClick={() => handleDelete(user.id, user.full_name)}
                      >
                        <Trash2 className="h-4 w-4 mr-2" /> Cabut Akses
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
            {initialProfiles.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                  Tidak ada anggota tim terdaftar.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
