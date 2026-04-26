'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addPasien(formData: FormData) {
  const supabase = await createClient()

  const data = {
    nama_pasien: formData.get('nama_pasien') as string,
    jenis_kelamin: formData.get('jenis_kelamin') as string,
    umur: parseInt(formData.get('umur') as string),
    kontak: formData.get('kontak') as string,
    kategori: formData.get('kategori') as string,
    kunjungan_terakhir: new Date().toISOString(),
  }

  const { error } = await supabase.from('pasien').insert([data])

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath('/pasien')
}

export async function deletePasien(id: string) {
  const supabase = await createClient()

  const { error } = await supabase.from('pasien').delete().eq('id', id)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath('/pasien')
}

export async function updatePasien(id: string, data: any) {
  const supabase = await createClient()

  const { error } = await supabase.from('pasien').update(data).eq('id', id)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath('/pasien')
}
