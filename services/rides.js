import { supabase } from '@/lib/supabase';
import { getRidePriceCents } from '@/utils/format';

export async function createRide(params) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { data: null, error: new Error('Debes iniciar sesión para pedir un viaje') };
  }

  const { data, error } = await supabase
    .from('rides')
    .insert({
      user_id: user.id,
      pickup_address: params.pickupAddress ?? 'Ubicación actual',
      pickup_lat: params.pickupLat ?? null,
      pickup_lng: params.pickupLng ?? null,
      dropoff_address: params.dropoffAddress,
      dropoff_lat: params.dropoffLat ?? null,
      dropoff_lng: params.dropoffLng ?? null,
      ride_type: params.rideType,
      price_cents: getRidePriceCents(params.rideType),
      status: 'requested',
    })
    .select()
    .single();

  if (error) return { data: null, error: new Error(error.message) };
  return { data, error: null };
}

export async function fetchUserRides() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { data: [], error: new Error('No autenticado') };
  }

  const { data, error } = await supabase
    .from('rides')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) return { data: [], error: new Error(error.message) };
  return { data: data ?? [], error: null };
}

export async function fetchRideCount(userId) {
  const { count, error } = await supabase
    .from('rides')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId)
    .eq('status', 'completed');

  if (error) return 0;
  return count ?? 0;
}
