import React from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { formatRupiah } from '../utils/helpers';

const KartuKursus = ({ kursus }) => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleClick = () => {
    if (user) {
      // Cek apakah kursus sudah dibeli? Sementara langsung ke detail
      navigate(`/kelas/${kursus.id}`);
    } else {
      navigate(`/kelas/${kursus.id}`);
    }
  };

  const handleBeli = (e) => {
    e.stopPropagation();
    if (!user) {
      navigate('/login');
    } else {
      navigate(`/checkout/${kursus.id}`);
    }
  };

  return (
    <div className="kartu-kursus" onClick={handleClick}>
      <div className="gambar-kursus">
        <div className="label-kategori">{kursus.kategori}</div>
        <img src={kursus.gambar} alt={kursus.judul} />
      </div>
      <div className="konten-kursus">
        <h3 className="judul-kursus">{kursus.judul}</h3>
        <div className="instruktur-kursus">
          <img
            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(kursus.instruktur)}&background=556B2F&color=fff`}
            alt={kursus.instruktur}
          />
          <span>{kursus.instruktur}</span>
        </div>
        <p className="deskripsi-kursus">{kursus.deskripsi}</p>
        <div className="meta-kursus">
          <div className="harga-kursus">{formatRupiah(kursus.harga)}</div>
          <div className="rating-kursus">
            <i className="fas fa-star"></i> {kursus.rating} <span>({kursus.jumlah_rating})</span>
          </div>
        </div>
        <button className="tombol-utama" style={{ width: '100%', marginTop: '1rem' }} onClick={handleBeli}>
          Lihat Detail
        </button>
      </div>
    </div>
  );
};

export default KartuKursus;