import { createClient } from '@/utils/supabase/server'
import PasienClient from './pasien-client'

export default async function PasienPage() {
  const supabase = await createClient()
  
  const { data: pasien, error } = await supabase
    .from('pasien')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching patients:', {
      message: error.message,
      details: error.details,
      hint: error.hint,
      code: error.code
    })
  }

  return <PasienClient initialPasien={pasien || []} />
}
