import { supabase } from '../supabaseClient';

export async function getKelasSayaByUser(userId) {
  const { data, error } = await supabase
    .from('kelas_saya')
    .select('*')
    .eq('user_id', userId);
  if (error) throw error;
  return data;
}

export async function addKelasSaya(kelas) {
  const { data, error } = await supabase
    .from('kelas_saya')
    .insert([kelas])
    .select();
  if (error) throw error;
  return data[0];
}

export async function updateProgressKelas(id, progress, modulSelesai) {
  const { data, error } = await supabase
    .from('kelas_saya')
    .update({ progress, modul_selesai: modulSelesai })
    .eq('id', id)
    .select();
  if (error) throw error;
  return data[0];
}

export async function updateStatusKelas(id, status) {
  const { data, error } = await supabase
    .from('kelas_saya')
    .update({ status })
    .eq('id', id)
    .select();
  if (error) throw error;
  return data[0];
}