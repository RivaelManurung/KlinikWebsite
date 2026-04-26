import { createClient } from '@/utils/supabase/server'
import UsersClient from './users-client'

export default async function TeamPage() {
  const supabase = await createClient()
  
  const { data: profiles, error } = await supabase
    .from('profiles')
    .select('*')
    .order('full_name', { ascending: true })

  if (error) {
    console.error('Error fetching profiles:', error)
  }

  return <UsersClient initialProfiles={profiles || []} />
}
