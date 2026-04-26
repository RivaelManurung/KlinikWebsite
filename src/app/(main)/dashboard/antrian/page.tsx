"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Play, SkipForward, CheckCircle, Volume2 } from "lucide-react"
import { toast } from "sonner"

export default function AntrianPage() {
  const queues = [
    { no: "A-012", name: "Idrus Afandi", poli: "Poli Umum", status: "Sedang Dipanggil" },
    { no: "A-013", name: "Rudi Hermawan", poli: "Poli Umum", status: "Menunggu" },
    { no: "B-005", name: "Siti Aminah", poli: "Poli Gigi", status: "Sedang Dipanggil" },
    { no: "C-002", name: "Ani Wijaya", poli: "Poli KIA", status: "Menunggu" },
  ]

  const handleCall = (no: string, poli: string) => {
    if (!window.speechSynthesis) {
      toast.error("Browser Anda tidak mendukung fitur suara.")
      return
    }

    // Nomor antrian diucapkan per karakter/angka agar lebih jelas
    const formattedNo = no.split("").join(" ")
    const text = `Antrian nomor ${formattedNo}, silakan memasuki ${poli}.`
    
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = "id-ID"
    utterance.rate = 0.9 // Sedikit lebih lambat agar jelas
    utterance.pitch = 1
    
    window.speechSynthesis.speak(utterance)
    toast.success(`Memanggil antrian ${no}...`)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Antrian Real-time</h1>
          <p className="text-muted-foreground text-sm">Monitor dan panggil pasien yang sedang mengantri.</p>
        </div>
        <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {queues.map((q, i) => (
          <Card key={i} className={`shadow-none border-border/50 bg-card/50 transition-all ${q.status === "Sedang Dipanggil" ? "ring-1 ring-foreground/20" : ""}`}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <Badge variant={q.status === "Sedang Dipanggil" ? "default" : "outline"} className="font-normal">
                  {q.status}
                </Badge>
                <span className="text-2xl font-black text-foreground">{q.no}</span>
              </div>
              <CardTitle className="mt-2 text-lg">{q.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-6 font-medium">{q.poli}</p>
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="flex-1 border-foreground/10 hover:bg-foreground hover:text-background"
                  onClick={() => handleCall(q.no, q.poli)}
                >
                  <Volume2 className="h-4 w-4 mr-1" /> Panggil
                </Button>
                <Button size="sm" variant="ghost" className="flex-1 text-muted-foreground">
                  <SkipForward className="h-4 w-4 mr-1" /> Lewati
                </Button>
                <Button size="sm" variant="secondary" className="flex-1">
                  <CheckCircle className="h-4 w-4 mr-1" /> Selesai
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
