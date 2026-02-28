import { supabase } from '../supabaseClient';

export async function getPesananByUser(userId) {
  const { data, error } = await supabase
    .from('pesanan')
    .select('*')
    .eq('user_id', userId)
    .order('tanggal', { ascending: false });
  if (error) throw error;
  return data;
}

export async function createPesanan(pesanan) {
  const { data, error } = await supabase
    .from('pesanan')
    .insert([pesanan])
    .select();
  if (error) throw error;
  return data[0];
}