import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import KategoriFilter from '../components/KategoriFilter';
import KartuKursus from '../components/KartuKursus';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';
import { getKursus } from '../services/api/kursus';

const Beranda = () => {
  const [kursus, setKursus] = useState([]);
  const [filteredKursus, setFilteredKursus] = useState([]);
  const [kategoriAktif, setKategoriAktif] = useState('semua');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getKursus({ unggulan: true });
         console.log('Data dari Supabase:', data);
        setKursus(data);
        setFilteredKursus(data);
      } catch (error) {
        console.error('Gagal mengambil data kursus:', error);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (kategoriAktif === 'semua') {
      setFilteredKursus(kursus);
    } else {
      setFilteredKursus(kursus.filter(k => k.kategori === kategoriAktif));
    }
  }, [kategoriAktif, kursus]);

  return (
    <>
      <Header />
      <Hero />
      <section className="kategori">
        <div className="kontainer">
          <h2 className="judul-bagian">Koleksi Video Pembelajaran Unggulan</h2>
          <p className="subjudul-bagian">Jelajahi Dunia Pengetahuan Melalui Pilihan Kami</p>
          <KategoriFilter aktifKategori={kategoriAktif} setKategori={setKategoriAktif} />
          <div className="grid-kursus">
            {filteredKursus.length > 0 ? (
              filteredKursus.map(k => <KartuKursus key={k.id} kursus={k} />)
            ) : (
              <div className="pesan-coming-soon">Kelas dalam kategori ini akan segera hadir! 🚀</div>
            )}
          </div>
        </div>
      </section>
      <Newsletter />
      <Footer />
    </>
  );
};

export default Beranda;