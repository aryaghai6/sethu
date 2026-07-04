'use client'
import { useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useUserStore } from '@/lib/stores/userStore'

export function useSupabaseUser() {
  const { profile, setProfile, setLoading } = useUserStore()

  useEffect(() => {
    const supabase = createClient()

    // Get current session
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      if (!user) { setProfile(null); setLoading(false); return }

      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      setProfile(data ?? null)
      setLoading(false)
    })

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (!session?.user) { setProfile(null); return }

        const { data } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single()

        setProfile(data ?? null)
      }
    )

    return () => subscription.unsubscribe()
  }, [setProfile, setLoading])

  return { profile }
}
