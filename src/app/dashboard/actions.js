"use server"

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function logout() {
  console.log("Logging out");
  //Step 1 - create the supabase client
  const supabase = await createClient()
  //Step 2 - sign out the user
  await supabase.auth.signOut()
  //Step 3 - redirect to the login page
  redirect('/login')
}
