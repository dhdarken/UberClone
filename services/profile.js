import { supabase } from '@/lib/supabase';

export async function fetchProfile(userId) {
  const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single();

  if (error) return { data: null, error: new Error(error.message) };
  return { data, error: null };
}

export async function updateProfile(
  userId,
  updates
) {
  const { error } = await supabase.from('profiles').update(updates).eq('id', userId);

  if (error) return { error: new Error(error.message) };
  return { error: null };
}
