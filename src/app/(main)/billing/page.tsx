import { createClient } from '@/utils/supabase/server'
import BillingClient from './billing-client'

export default async function BillingPage() {
  const supabase = await createClient()
  
  const { data: invoices, error } = await supabase
    .from('billing')
    .select(`
      *,
      pasien (
        nama_pasien
      )
    `)
    .order('date', { ascending: false })

  const { data: pasien } = await supabase
    .from('pasien')
    .select('id, nama_pasien')
    .order('nama_pasien', { ascending: true })

  if (error) {
    console.error('Error fetching billing:', error)
  }

  return <BillingClient initialInvoices={invoices || []} patients={pasien || []} />
}
