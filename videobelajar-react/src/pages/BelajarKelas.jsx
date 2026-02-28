import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import useAuth from '../hooks/useAuth'; // sesuaikan path
import Header from '../components/Header';
import { getKursusById } from '../services/api/kursus';
import { getKelasSayaByUser, updateProgressKelas } from '../services/api/kelasSaya';

const BelajarKelas = () => {
  const { id } = useParams(); // ambil id dari URL
  const { user } = useAuth();
  const [kursus, setKursus] = useState(null);
  const [kelasSaya, setKelasSaya] = useState(null);
  const [modulAktif, setModulAktif] = useState(0);
  const [loading, setLoading] = useState(true);

  // Data dummy modul
  const modul = [
    { tipe: 'video', judul: 'Introduction', durasi: '12 Menit' },
    { tipe: 'video', judul: 'Basics', durasi: '12 Menit' },
    { tipe: 'rangkuman', judul: 'Rangkuman', durasi: '12 Menit' },
    { tipe: 'quiz', judul: 'Quiz', durasi: '10 Pertanyaan' },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const kursusData = await getKursusById(id);
        setKursus(kursusData);
        if (user) {
          const kelasData = await getKelasSayaByUser(user.id, id);
          setKelasSaya(kelasData);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, user]);

  const handleTandaiSelesai = async () => {
    if (!kelasSaya) return;
    const newSelesai = modulAktif + 1;
    if (newSelesai > kelasSaya.modul_selesai) {
      const updated = await updateProgressKelas(
        kelasSaya.id,
        Math.floor((newSelesai / kelasSaya.modul_total) * 100),
        newSelesai
      );
      setKelasSaya(updated[0]);
    }
    if (modulAktif < modul.length - 1) {
      setModulAktif(modulAktif + 1);
    }
  };

  const renderKonten = () => {
    const m = modul[modulAktif];
    if (!m) return null;
    if (m.tipe === 'video') {
      return (
        <div className="kartu-video-belajar">
          <div className="thumbnail-video-belajar">
            <img src={kursus?.gambar} alt="Preview" />
            <button className="tombol-play-video-belajar" onClick={() => alert('Fitur video coming soon')}>
              <i className="fas fa-play"></i>
            </button>
          </div>
          <div className="info-video-belajar">
            <h3>{m.judul}</h3>
            <p className="deskripsi-video-belajar">Deskripsi video...</p>
            <div className="navigasi-video-belajar">
              <button className="tombol-modul-sebelumnya" disabled={modulAktif === 0} onClick={() => setModulAktif(modulAktif - 1)}>
                <i className="fas fa-arrow-left"></i> Sebelumnya
              </button>
              <button className="tombol-tandai-selesai" onClick={handleTandaiSelesai}>Tandai sebagai Selesai</button>
              <button className="tombol-modul-berikutnya" disabled={modulAktif === modul.length - 1} onClick={() => setModulAktif(modulAktif + 1)}>
                Selanjutnya <i className="fas fa-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
      );
    } else if (m.tipe === 'rangkuman') {
      return (
        <div className="kartu-rangkuman">
          <h3>{m.judul}</h3>
          <div style={{ background: '#F5F5F5', padding: '1.5rem', borderRadius: '8px' }}>
            Rangkuman materi akan ditampilkan di sini.
          </div>
          <div className="navigasi-video-belajar">
            <button className="tombol-modul-sebelumnya" disabled={modulAktif === 0} onClick={() => setModulAktif(modulAktif - 1)}>
              <i className="fas fa-arrow-left"></i> Sebelumnya
            </button>
            <button className="tombol-tandai-selesai" onClick={handleTandaiSelesai}>Tandai sebagai Selesai</button>
            <button className="tombol-modul-berikutnya" disabled={modulAktif === modul.length - 1} onClick={() => setModulAktif(modulAktif + 1)}>
              Selanjutnya <i className="fas fa-arrow-right"></i>
            </button>
          </div>
        </div>
      );
    } else if (m.tipe === 'quiz') {
      return (
        <div className="pesan-coming-soon">
          <i className="fas fa-question-circle" style={{ fontSize: '3rem', color: '#FFC107' }}></i>
          <h3>Fitur Quiz Sedang Dalam Pengembangan</h3>
          <p>Segera hadir!</p>
        </div>
      );
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <>
      <Header />
      <section className="halaman-belajar-kelas">
        <div className="kontainer">
          <div className="grid-belajar-kelas">
            <div className="sidebar-modul">
              <div className="header-sidebar">
                <h4>Daftar Modul</h4>
                <button className="tombol-download-modul" onClick={() => alert('Download rangkuman coming soon')}>
                  <i className="fas fa-download"></i> Download Rangkuman
                </button>
              </div>
              <div className="daftar-modul">
                {modul.map((m, idx) => (
                  <div
                    key={idx}
                    className={`modul-item-belajar ${idx === modulAktif ? 'aktif' : ''} ${kelasSaya && idx < kelasSaya.modul_selesai ? 'selesai' : ''}`}
                    onClick={() => setModulAktif(idx)}
                  >
                    <div className={`icon-modul ${m.tipe}`}>
                      {m.tipe === 'video' && <i className="fas fa-play-circle"></i>}
                      {m.tipe === 'rangkuman' && <i className="fas fa-file-alt"></i>}
                      {m.tipe === 'quiz' && <i className="fas fa-question-circle"></i>}
                    </div>
                    <div className="info-modul">
                      <h5>{m.judul}</h5>
                      <div className="durasi-modul">{m.durasi}</div>
                    </div>
                    {kelasSaya && idx < kelasSaya.modul_selesai && (
                      <div className="status-modul selesai"><i className="fas fa-check"></i></div>
                    )}
                  </div>
                ))}
              </div>
              <div className="info-kelas-sidebar">
                <div className="modul-selesai-info">
                  <span>Modul Selesai:</span>
                  <span>{kelasSaya ? `${kelasSaya.modul_selesai}/${kelasSaya.modul_total}` : '0/4'}</span>
                </div>
                <div className="aksi-kelas-sidebar">
                  <button className="tombol-ujian-akhir" onClick={() => alert('Ujian akhir coming soon')}>
                    Ujian Akhir
                  </button>
                  {kelasSaya && kelasSaya.status === 'selesai' && (
                    <button className="tombol-sertifikat" onClick={() => alert('Sertifikat coming soon')}>
                      Ambil Sertifikat
                    </button>
                  )}
                </div>
              </div>
            </div>
            <div className="konten-utama-belajar">
              {renderKonten()}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BelajarKelas;