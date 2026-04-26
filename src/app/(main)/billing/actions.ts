'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addBilling(formData: FormData) {
  const supabase = await createClient()

  const data = {
    patient_id: formData.get('patient_id') as string,
    amount: parseFloat(formData.get('amount') as string),
    method: formData.get('method') as string,
    status: formData.get('status') as string || 'Proses',
    date: new Date().toISOString().split('T')[0],
  }

  const { error } = await supabase.from('billing').insert([data])

  if (error) throw new Error(error.message)

  revalidatePath('/billing')
}

export async function updateBillingStatus(id: string, status: string) {
  const supabase = await createClient()
  const { error } = await supabase.from('billing').update({ status }).eq('id', id)
  if (error) throw new Error(error.message)
  revalidatePath('/billing')
}

export async function deleteBilling(id: string) {
  const supabase = await createClient()
  const { error } = await supabase.from('billing').delete().eq('id', id)
  if (error) throw new Error(error.message)
  revalidatePath('/billing')
}
