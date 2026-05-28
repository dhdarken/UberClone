import { supabase } from '@/lib/supabase';

export async function fetchSavedPlaces() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { data: [], error: new Error('No autenticado') };
  }

  const { data, error } = await supabase
    .from('saved_places')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: true });

  if (error) return { data: [], error: new Error(error.message) };
  return { data: data ?? [], error: null };
}
