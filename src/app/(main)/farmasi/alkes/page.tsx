"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Search, Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const equipment = [
  { name: "Masker Bedah 3-Ply", stock: 250, unit: "Box", status: "Aman" },
  { name: "Hand Sanitizer 500ml", stock: 15, unit: "Botol", status: "Stok Rendah" },
  { name: "Sarung Tangan Nitril", stock: 80, unit: "Box", status: "Aman" },
  { name: "Spuit 3cc", stock: 500, unit: "Pcs", status: "Aman" },
]

export default function MedicalEquipmentPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Alat Kesehatan</h1>
          <p className="text-muted-foreground">Stok sarana dan prasarana medis habis pakai.</p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" /> Stok Masuk
        </Button>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nama Alat</TableHead>
              <TableHead>Jumlah Stok</TableHead>
              <TableHead>Satuan</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {equipment.map((item, i) => (
              <TableRow key={i}>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell>{item.stock}</TableCell>
                <TableCell>{item.unit}</TableCell>
                <TableCell>
                  <Badge variant={item.status === "Aman" ? "default" : "destructive"}>
                    {item.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">Edit</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
