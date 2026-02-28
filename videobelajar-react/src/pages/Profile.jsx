import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { getUserById } from '../services/api/user';

const Profil = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      getUserById(user.id)
        .then(data => setUserData(data))
        .catch(err => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [user]);

  if (loading) return <div>Loading...</div>;

  return (
    <>
      <Header />
      <section className="halaman-profil">
        <div className="kontainer">
          <h1 className="judul-bagian">Profil Saya</h1>
          <div className="kartu-profil">
            <div className="foto-profil-besar">
              <img
                src={user?.user_metadata?.avatar_url || `https://ui-avatars.com/api/?name=${userData?.nama || 'Pengguna'}&background=2196F3&color=fff&length=1`}
                alt="Profil"
              />
            </div>
            <h2>{userData?.nama}</h2>
            <p>{user?.email}</p>
            <div className="info-profil">
              <div className="info-item"><span>Jenis Kelamin:</span><span>{userData?.jenis_kelamin || '-'}</span></div>
              <div className="info-item"><span>Nomor HP:</span><span>{userData?.telepon || '-'}</span></div>
              <div className="info-item"><span>Bergabung sejak:</span><span>{new Date(user?.created_at).toLocaleDateString('id-ID')}</span></div>
              <div className="info-item"><span>Kelas Diikuti:</span><span>0 kelas</span></div>
              <div className="info-item"><span>Total Pembelian:</span><span>Rp 0</span></div>
            </div>
            <button className="tombol-utama" style={{ marginTop: '1.5rem' }} onClick={() => navigate('/edit-profil')}>Edit Profil</button>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Profil;