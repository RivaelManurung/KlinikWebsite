'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addObat(formData: FormData) {
  const supabase = await createClient()

  const data = {
    nama_obat: formData.get('nama_obat') as string,
    kategori: formData.get('kategori') as string,
    stok: parseInt(formData.get('stok') as string),
    harga_jual: parseFloat(formData.get('harga_jual') as string),
    satuan: formData.get('satuan') as string || 'Unit',
    status: parseInt(formData.get('stok') as string) > 0 ? 'Tersedia' : 'Habis'
  }

  const { error } = await supabase.from('obat').insert([data])

  if (error) throw new Error(error.message)

  revalidatePath('/farmasi')
}

export async function deleteObat(id: string) {
  const supabase = await createClient()
  const { error } = await supabase.from('obat').delete().eq('id', id)
  if (error) throw new Error(error.message)
  revalidatePath('/farmasi')
}
