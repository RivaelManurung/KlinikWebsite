'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addRekamMedis(formData: FormData) {
  const supabase = await createClient()

  const data = {
    patient_id: formData.get('patient_id') as string,
    keluhan: formData.get('keluhan') as string,
    diagnosa: formData.get('diagnosa') as string,
    terapi: formData.get('terapi') as string,
    dokter_name: formData.get('dokter_name') as string,
    tanggal: new Date().toISOString(),
  }

  const { error } = await supabase.from('rekam_medis').insert([data])

  if (error) throw new Error(error.message)

  revalidatePath('/rekam-medis')
}

export async function deleteRekamMedis(id: string) {
  const supabase = await createClient()
  const { error } = await supabase.from('rekam_medis').delete().eq('id', id)
  if (error) throw new Error(error.message)
  revalidatePath('/rekam-medis')
}
