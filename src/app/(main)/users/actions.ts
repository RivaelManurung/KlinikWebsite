'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

// Note: Team management often involves inviting users or managing a 'profiles' table
// For this simulation, we'll assume a 'profiles' table exists

export async function addProfile(formData: FormData) {
  const supabase = await createClient()

  const data = {
    full_name: formData.get('name') as string,
    email: formData.get('email') as string,
    role: formData.get('role') as string,
    status: 'Active',
    last_login: new Date().toISOString()
  }

  const { error } = await supabase.from('profiles').insert([data])

  if (error) throw new Error(error.message)

  revalidatePath('/users')
}

export async function deleteProfile(id: string) {
  const supabase = await createClient()
  const { error } = await supabase.from('profiles').delete().eq('id', id)
  if (error) throw new Error(error.message)
  revalidatePath('/users')
}
