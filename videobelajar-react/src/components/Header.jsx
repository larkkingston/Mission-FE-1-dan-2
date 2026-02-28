import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header>
      <div className="kontainer">
        <div className="konten-header">
          <div className="logo" onClick={() => navigate('/')}>
            <span className="bagian-video">video</span>
            <span className="bagian-bela">bela</span>
            <span className="bagian-jar">jar</span>
          </div>
          <div className="info-pengguna">
            <div id="aksi-pengguna">
              {!user ? (
                <div className="aksi-pengguna">
                  <button className="tombol-teks" onClick={() => navigate('/login')}>Masuk</button>
                  <button className="tombol-teks" onClick={() => navigate('/daftar')}>Daftar</button>
                </div>
              ) : null}
            </div>
            <div className="aksi-pengguna">
              <button className="tombol-menu" onClick={toggleMenu}>
                Menu <i className="fas fa-chevron-down"></i>
              </button>
              {menuOpen && (
                <div className="dropdown-menu aktif" onClick={closeMenu}>
                  <button className="item-menu" onClick={() => { navigate('/profil'); closeMenu(); }}>Profil</button>
                  <button className="item-menu" onClick={() => { navigate('/kelas'); closeMenu(); }}>Kelas</button>
                  <button className="item-menu" onClick={() => { navigate('/kelas-saya'); closeMenu(); }}>Kelas Saya</button>
                  <button className="item-menu" onClick={() => { navigate('/pesanan-saya'); closeMenu(); }}>Pesanan Saya</button>
                  {user && <button className="item-menu" onClick={handleLogout}>Logout</button>}
                </div>
              )}
            </div>
            <div className="foto-profil" onClick={() => navigate('/profil')}>
              <img
                src={user?.user_metadata?.avatar_url || `https://ui-avatars.com/api/?name=${user?.user_metadata?.nama || 'Pengguna'}&background=2196F3&color=fff&length=1`}
                alt="Profil"
                id="gambar-profil"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;