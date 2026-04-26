import { createClient } from '@/utils/supabase/server'
import RekamMedisClient from './rekam-medis-client'

export default async function MedicalRecordPage() {
  const supabase = await createClient()
  
  const { data: records, error } = await supabase
    .from('rekam_medis')
    .select(`
      *,
      pasien (
        nama_pasien
      )
    `)
    .order('tanggal', { ascending: false })

  const { data: pasien } = await supabase
    .from('pasien')
    .select('id, nama_pasien')
    .order('nama_pasien', { ascending: true })

  if (error) {
    console.error('Error fetching medical records:', error)
  }

  return <RekamMedisClient initialRecords={records || []} patients={pasien || []} />
}
