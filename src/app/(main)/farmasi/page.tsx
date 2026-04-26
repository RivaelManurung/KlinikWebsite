import { createClient } from '@/utils/supabase/server'
import FarmasiClient from './farmasi-client'

export default async function PharmacyPage() {
  const supabase = await createClient()
  
  const { data: obat, error } = await supabase
    .from('obat')
    .select('*')
    .order('nama_obat', { ascending: true })

  if (error) {
    console.error('Error fetching medicine:', error)
  }

  return <FarmasiClient initialObat={obat || []} />
}
