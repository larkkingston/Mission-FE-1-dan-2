import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Daftar = () => {
  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    jenisKelamin: '',
    telepon: '',
    password: '',
    konfirmasiSandi: '',
  });
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.konfirmasiSandi) {
      setError('Konfirmasi kata sandi tidak sesuai');
      return;
    }
    try {
      const { nama, email, jenisKelamin, telepon, password } = formData;
      await register(email, password, { nama, jenis_kelamin: jenisKelamin, telepon });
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
            <h2 className="judul-auth">Pendaftaran Akun</h2>
            <p className="subjudul-auth">Bergabunglah dengan kami dan mulai perjalanan belajar Anda</p>
          </div>
          <form onSubmit={handleSubmit}>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <div className="kelompok-form">
              <label htmlFor="nama">Nama Lengkap</label>
              <input type="text" id="nama" name="nama" className="kontrol-form" placeholder="Masukkan nama lengkap" value={formData.nama} onChange={handleChange} required />
            </div>
            <div className="kelompok-form">
              <label htmlFor="email">E-mail</label>
              <input type="email" id="email" name="email" className="kontrol-form" placeholder="Masukkan alamat email" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="kelompok-form">
              <label htmlFor="jenisKelamin">Jenis Kelamin</label>
              <select id="jenisKelamin" name="jenisKelamin" className="kontrol-form" value={formData.jenisKelamin} onChange={handleChange} required>
                <option value="">Pilih Jenis Kelamin</option>
                <option value="Laki-laki">Laki-laki</option>
                <option value="Perempuan">Perempuan</option>
              </select>
            </div>
            <div className="kelompok-form">
              <label htmlFor="telepon">Nomor HP</label>
              <input type="tel" id="telepon" name="telepon" className="kontrol-form" placeholder="Masukkan nomor handphone" value={formData.telepon} onChange={handleChange} required />
            </div>
            <div className="kelompok-form">
              <label htmlFor="password">Kata Sandi</label>
              <input type="password" id="password" name="password" className="kontrol-form" placeholder="Buat kata sandi" value={formData.password} onChange={handleChange} required />
            </div>
            <div className="kelompok-form">
              <label htmlFor="konfirmasiSandi">Konfirmasi Kata Sandi</label>
              <input type="password" id="konfirmasiSandi" name="konfirmasiSandi" className="kontrol-form" placeholder="Konfirmasi kata sandi" value={formData.konfirmasiSandi} onChange={handleChange} required />
            </div>
            <button type="submit" className="tombol-auth">Daftar</button>
            <div className="pemisah"><span>Atau</span></div>
            <button type="button" className="tombol-google" onClick={() => alert('Fitur SSO Google sedang dalam pengembangan.')}>
              <i className="fab fa-google"></i> Daftar dengan Google
            </button>
            <div className="tautan-auth">
              Sudah punya akun? <Link to="/login">Masuk sekarang</Link>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Daftar;