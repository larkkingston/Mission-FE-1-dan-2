// Kelas.jsx
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import KartuKursus from '../components/KartuKursus';
import Pagination from '../components/Pagination';
import { getKursus } from '../services/api/kursus';

const Kelas = () => {
  const [searchParams] = useSearchParams(); // Hanya ambil searchParams
  const [kursus, setKursus] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Inisialisasi filter dari URL
  const [bidang, setBidang] = useState(searchParams.get('kategori') || 'semua');
  const [harga, setHarga] = useState('semua');
  const [durasi, setDurasi] = useState('semua');
  const [sortir, setSortir] = useState('default');
  const [search, setSearch] = useState('');

  // ... sisanya sama

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getKursus();
        setKursus(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    let hasil = [...kursus];

    // Filter bidang
    if (bidang !== 'semua') {
      hasil = hasil.filter(k => k.kategori === bidang);
    }

    // Filter harga sederhana
    if (harga !== 'semua') {
      const [min, max] = harga.split('-').map(Number);
      hasil = hasil.filter(k => k.harga >= min && k.harga <= max);
    }

    // Filter durasi (asumsi durasi dalam jam)
    if (durasi !== 'semua') {
      const [min, max] = durasi.split('-').map(Number);
      hasil = hasil.filter(k => k.durasi >= min && k.durasi <= max);
    }

    // Pencarian
    if (search) {
      hasil = hasil.filter(k => k.judul.toLowerCase().includes(search.toLowerCase()));
    }

    // Sorting
    switch (sortir) {
      case 'a-z':
        hasil.sort((a, b) => a.judul.localeCompare(b.judul));
        break;
      case 'z-a':
        hasil.sort((a, b) => b.judul.localeCompare(a.judul));
        break;
      case 'harga-terendah':
        hasil.sort((a, b) => a.harga - b.harga);
        break;
      case 'harga-tertinggi':
        hasil.sort((a, b) => b.harga - a.harga);
        break;
      case 'rating-terendah':
        hasil.sort((a, b) => a.rating - b.rating);
        break;
      case 'rating-tertinggi':
        hasil.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    setFiltered(hasil);
    setCurrentPage(1);
  }, [bidang, harga, durasi, sortir, search, kursus]);

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentKursus = filtered.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  const handleSearch = (e) => {
    e.preventDefault();
    // search sudah di-handle di useEffect
  };

  return (
    <>
      <Header />
      <section className="halaman-kelas">
        <div className="kontainer">
          <h1 className="judul-bagian">Semua Kelas</h1>
          <form className="pencarian-kelas" onSubmit={handleSearch}>
            <input
              type="text"
              className="input-pencarian"
              placeholder="Cari kelas..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="submit" className="tombol-pencarian">Cari</button>
          </form>
          <div className="filter-sortir">
            <div className="filter-group">
              <label htmlFor="bidang">Bidang Studi</label>
              <select className="select-filter" id="bidang" value={bidang} onChange={(e) => setBidang(e.target.value)}>
                <option value="semua">Semua Bidang</option>
                <option value="pemasaran">Pemasaran</option>
                <option value="desain">Desain</option>
                <option value="pengembangan-diri">Pengembangan Diri</option>
                <option value="bisnis">Bisnis</option>
                <option value="teknologi">Teknologi</option>
              </select>
            </div>
            <div className="filter-group">
              <label htmlFor="harga">Harga</label>
              <select className="select-filter" id="harga" value={harga} onChange={(e) => setHarga(e.target.value)}>
                <option value="semua">Semua Harga</option>
                <option value="0-200000">Rp 0 - 200.000</option>
                <option value="200000-400000">Rp 200.000 - 400.000</option>
                <option value="400000-9999999">Rp 400.000+</option>
              </select>
            </div>
            <div className="filter-group">
              <label htmlFor="durasi">Durasi</label>
              <select className="select-filter" id="durasi" value={durasi} onChange={(e) => setDurasi(e.target.value)}>
                <option value="semua">Semua Durasi</option>
                <option value="0-5">0-5 jam</option>
                <option value="5-10">5-10 jam</option>
                <option value="10-999">10+ jam</option>
              </select>
            </div>
            <div className="filter-group">
              <label htmlFor="sortir">Urutkan</label>
              <select className="select-filter" id="sortir" value={sortir} onChange={(e) => setSortir(e.target.value)}>
                <option value="default">Default</option>
                <option value="a-z">A to Z</option>
                <option value="z-a">Z to A</option>
                <option value="harga-terendah">Harga Terendah</option>
                <option value="harga-tertinggi">Harga Tertinggi</option>
                <option value="rating-terendah">Rating Terendah</option>
                <option value="rating-tertinggi">Rating Tertinggi</option>
              </select>
            </div>
          </div>
          <div className="grid-kursus">
            {currentKursus.map(k => <KartuKursus key={k.id} kursus={k} />)}
          </div>
          {totalPages > 1 && (
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
          )}
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Kelas;