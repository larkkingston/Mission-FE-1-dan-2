import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { getUserById, updateUser, uploadFotoProfil } from '../services/api/user';

const EditProfil = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    jenisKelamin: '',
    telepon: '',
    password: '',
  });
  const [fotoFile, setFotoFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      getUserById(user.id).then(data => {
        setFormData({
          nama: data.nama || '',
          email: user.email,
          jenisKelamin: data.jenis_kelamin || '',
          telepon: data.telepon || '',
          password: '',
        });
        setPreview(data.foto_profil || `https://ui-avatars.com/api/?name=${data.nama}&background=2196F3&color=fff&length=1`);
        setLoading(false);
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFotoFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let fotoUrl = null;
      if (fotoFile) {
        fotoUrl = await uploadFotoProfil(fotoFile, user.id);
      }
      await updateUser(user.id, {
        nama: formData.nama,
        jenis_kelamin: formData.jenisKelamin,
        telepon: formData.telepon,
        foto_profil: fotoUrl,
      });
      alert('Profil berhasil diperbarui');
      navigate('/profil');
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <>
      <Header />
      <section className="halaman-edit-profil">
        <div className="kontainer">
          <h1 className="judul-bagian">Edit Profil</h1>
          <div className="kartu-profil">
            <form onSubmit={handleSubmit} className="form-edit-profil">
              <div className="kelompok-form">
                <label htmlFor="nama">Nama Lengkap</label>
                <input type="text" id="nama" name="nama" className="kontrol-form" value={formData.nama} onChange={handleChange} required />
              </div>
              <div className="kelompok-form">
                <label htmlFor="email">E-mail</label>
                <input type="email" id="email" name="email" className="kontrol-form" value={formData.email} disabled />
              </div>
              <div className="kelompok-form">
                <label htmlFor="jenisKelamin">Jenis Kelamin</label>
                <select id="jenisKelamin" name="jenisKelamin" className="kontrol-form" value={formData.jenisKelamin} onChange={handleChange} required>
                  <option value="Laki-laki">Laki-laki</option>
                  <option value="Perempuan">Perempuan</option>
                </select>
              </div>
              <div className="kelompok-form">
                <label htmlFor="telepon">Nomor HP</label>
                <input type="tel" id="telepon" name="telepon" className="kontrol-form" value={formData.telepon} onChange={handleChange} required />
              </div>
              <div className="kelompok-form">
                <label htmlFor="foto">Foto Profil</label>
                <div className="preview-foto-container">
                  <img src={preview} alt="Preview" className="preview-foto-profil" />
                  <div className="info-upload-foto">
                    <input type="file" id="foto" className="input-file" accept="image/*" onChange={handleFileChange} />
                    <p className="catatan-upload">Ukuran maksimum: 2MB. Format: JPG, PNG, GIF.</p>
                  </div>
                </div>
              </div>
              <div>
                <button type="button" className="tombol-hapus-foto" onClick={() => { setFotoFile(null); setPreview(''); }}>
                  <i className="fas fa-trash"></i> Hapus Foto Profil
                </button>
              </div>
              <div className="kelompok-form">
                <label htmlFor="password">Kata Sandi Baru (kosongkan jika tidak ingin mengubah)</label>
                <input type="password" id="password" name="password" className="kontrol-form" value={formData.password} onChange={handleChange} />
              </div>
              <button type="submit" className="tombol-utama">Simpan Perubahan</button>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default EditProfil;