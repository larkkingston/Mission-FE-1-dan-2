import { supabase } from '../supabaseClient';

export async function getKursus({ kategori, hargaRange, durasiRange, sortBy, search, unggulan } = {}) {
  console.log('getKursus dipanggil dengan:', { kategori, hargaRange, durasiRange, sortBy, search, unggulan });
  
  let query = supabase.from('kursus').select('*');

  if (unggulan !== undefined) {
    query = query.eq('unggulan', unggulan);
  }

  if (kategori && kategori !== 'semua') {
    query = query.eq('kategori', kategori);
  }

  if (hargaRange && hargaRange !== 'semua') {
    const [min, max] = hargaRange.split('-').map(Number);
    query = query.gte('harga', min).lte('harga', max);
  }

  if (durasiRange && durasiRange !== 'semua') {
    const [min, max] = durasiRange.split('-').map(Number);
    query = query.gte('durasi', min).lte('durasi', max);
  }

  if (search) {
    query = query.ilike('judul', `%${search}%`);
  }

  if (sortBy) {
    switch (sortBy) {
      case 'a-z':
        query = query.order('judul', { ascending: true });
        break;
      case 'z-a':
        query = query.order('judul', { ascending: false });
        break;
      case 'harga-terendah':
        query = query.order('harga', { ascending: true });
        break;
      case 'harga-tertinggi':
        query = query.order('harga', { ascending: false });
        break;
      case 'rating-tertinggi':
        query = query.order('rating', { ascending: false });
        break;
      default:
        query = query.order('id', { ascending: true });
    }
  }

  const { data, error } = await query;
  
  if (error) {
    console.error('Error Supabase:', error);
    throw error;
  }
  
  console.log('Hasil query:', data);
  return data;
}

export const getKursusUnggulan = async () => {
  const { data, error } = await supabase.from('kursus').select('*').eq('unggulan', true);
  if (error) throw error;
  return data;
};

export async function getKursusById(id) {
  const { data, error } = await supabase
    .from('kursus')
    .select('*')
    .eq('id', id)
    .single();
  if (error) throw error;
  return data;
}

export async function addKursus(kursusBaru) {
  const { data, error } = await supabase
    .from('kursus')
    .insert([kursusBaru])
    .select();
  if (error) throw error;
  return data[0];
}

export async function updateKursus(id, updatedData) {
  const { data, error } = await supabase
    .from('kursus')
    .update(updatedData)
    .eq('id', id)
    .select();
  if (error) throw error;
  return data[0];
}

export async function deleteKursus(id) {
  const { error } = await supabase
    .from('kursus')
    .delete()
    .eq('id', id);
  if (error) throw error;
  return true;
}