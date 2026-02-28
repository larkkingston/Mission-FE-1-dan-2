import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { getKelasSayaByUser } from '../services/api/kelasSaya';

const KelasSaya = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [kelas, setKelas] = useState([]);
  const [filter, setFilter] = useState('semua');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      getKelasSayaByUser(user.id)
        .then(data => setKelas(data))
        .catch(err => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [user]);

  const filteredKelas = kelas.filter(k => {
    if (filter === 'berjalan') return k.status === 'berjalan';
    if (filter === 'selesai') return k.status === 'selesai';
    return true;
  });

  if (loading) return <div>Loading...</div>;

  return (
    <>
      <Header />
      <section className="halaman-kelas-saya">
        <div className="kontainer">
          <h1 className="judul-bagian">Kelas Saya</h1>
          <div className="tab-kelas-saya">
            <button className={`tab-item ${filter === 'semua' ? 'aktif' : ''}`} onClick={() => setFilter('semua')}>Semua Kelas</button>
            <button className={`tab-item ${filter === 'berjalan' ? 'aktif' : ''}`} onClick={() => setFilter('berjalan')}>Sedang Berjalan</button>
            <button className={`tab-item ${filter === 'selesai' ? 'aktif' : ''}`} onClick={() => setFilter('selesai')}>Selesai</button>
          </div>
          <div className="daftar-kelas-saya">
            {filteredKelas.length === 0 ? (
              <p className="teks-tengah">Belum ada kelas.</p>
            ) : (
              filteredKelas.map((k) => (
                <div key={k.id} className="kartu-kelas-saya">
                  <div className="header-kelas-saya">
                    <span className={`status-kelas ${k.status === 'selesai' ? 'status-berhasil' : 'status-menunggu'}`}>
                      {k.status === 'selesai' ? 'Selesai' : 'Sedang Berjalan'}
                    </span>
                    <div className="progress-kelas">
                      <span className="progress-text">Progress {k.progress}%</span>
                      <div className="progress-bar"><div className="progress-value" style={{ width: `${k.progress}%` }}></div></div>
                    </div>
                  </div>
                  <h3 className="judul-kelas-saya">{k.judul}</h3>
                  <div className="instruktur-kelas-saya">
                    <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(k.instruktur)}&background=556B2F&color=fff`} alt="" />
                    <span>{k.instruktur}</span>
                  </div>
                  <p className="deskripsi-kelas-saya">{k.deskripsi}</p>
                  <div className="progress-kelas-saya">Modul selesai: {k.modul_selesai}/{k.modul_total}</div>
                  <div className="aksi-kelas-saya">
                    <button className="tombol-detail" onClick={() => navigate(`/belajar/${k.kursus_id}`)}>Lanjutkan Belajar</button>
                    {k.status === 'selesai' && <button className="tombol-sertifikat" onClick={() => alert('Fitur sertifikat dalam pengembangan')}>Ambil Sertifikat</button>}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default KelasSaya;