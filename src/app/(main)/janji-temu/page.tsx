import { createClient } from '@/utils/supabase/server'
import JanjiTemuClient from './janji-temu-client'

export default async function AppointmentPage() {
  const supabase = await createClient()
  
  // Fetch appointments with patient details
  const { data: janji, error } = await supabase
    .from('janji_temu')
    .select(`
      *,
      pasien (
        nama_pasien
      )
    `)
    .order('tanggal', { ascending: true })
    .order('jam', { ascending: true })

  const { data: pasien } = await supabase
    .from('pasien')
    .select('id, nama_pasien')
    .order('nama_pasien', { ascending: true })

  if (error) {
    console.error('Error fetching appointments:', error)
  }

  return <JanjiTemuClient initialJanji={janji || []} patients={pasien || []} />
}
