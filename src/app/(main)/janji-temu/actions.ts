'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addJanjiTemu(formData: FormData) {
  const supabase = await createClient()

  const data = {
    patient_id: formData.get('patient_id') as string || null,
    dokter_name: formData.get('dokter_name') as string,
    tanggal: formData.get('tanggal') as string,
    jam: formData.get('jam') as string,
    poli: formData.get('poli') as string,
    status: 'Menunggu'
  }

  const { error } = await supabase.from('janji_temu').insert([data])

  if (error) throw new Error(error.message)

  revalidatePath('/janji-temu')
}

export async function updateJanjiStatus(id: string, status: string) {
  const supabase = await createClient()
  const { error } = await supabase.from('janji_temu').update({ status }).eq('id', id)
  if (error) throw new Error(error.message)
  revalidatePath('/janji-temu')
}

export async function deleteJanjiTemu(id: string) {
  const supabase = await createClient()
  const { error } = await supabase.from('janji_temu').delete().eq('id', id)
  if (error) throw new Error(error.message)
  revalidatePath('/janji-temu')
}
