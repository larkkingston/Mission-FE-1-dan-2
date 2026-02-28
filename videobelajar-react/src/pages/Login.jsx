import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <Header />
      <div className="halaman-auth">
        <div className="kartu-auth">
          <div className="header-auth">
            <div className="logo-auth">
              <span className="bagian-video">video</span>
              <span className="bagian-bela">bela</span>
              <span className="bagian-jar">jar</span>
            </div>
            <h2 className="judul-auth">Masuk ke Akun</h2>
            <p className="subjudul-auth">Selamat datang kembali! Silakan masuk ke akun Anda</p>
          </div>
          <form onSubmit={handleSubmit}>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <div className="kelompok-form">
              <label htmlFor="email">E-mail</label>
              <input
                type="email"
                id="email"
                className="kontrol-form"
                placeholder="Masukkan alamat email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="kelompok-form">
              <label htmlFor="sandi">Kata Sandi</label>
              <input
                type="password"
                id="sandi"
                className="kontrol-form"
                placeholder="Masukkan kata sandi"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="opsi-form">
              <div className="ingat-saya">
                <input type="checkbox" id="ingat" />
                <label htmlFor="ingat">Ingat saya</label>
              </div>
              <Link to="#" className="lupa-sandi">Lupa kata sandi?</Link>
            </div>
            <button type="submit" className="tombol-auth">Masuk</button>
            <div className="tautan-auth">
              Belum punya akun? <Link to="/daftar">Daftar sekarang</Link>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Login;