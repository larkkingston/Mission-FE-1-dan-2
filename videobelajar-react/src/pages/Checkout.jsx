import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useKursusById } from '../hooks/useKursus';
import { createPesanan } from '../services/api/pesanan';
import { addKelasSaya } from '../services/api/kelasSaya';
import { formatRupiah } from '../utils/helpers';

const Checkout = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { kursus, loading } = useKursusById(id);
  const [metode, setMetode] = useState('bca');
  const [nomorVA, setNomorVA] = useState('');
  const [waktu, setWaktu] = useState(50 * 60 + 65); // 50 menit 65 detik

  useEffect(() => {
    if (kursus) {
      generateVA('bca');
    }
  }, [kursus]);

  useEffect(() => {
    const timer = setInterval(() => {
      setWaktu(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const generateVA = (met) => {
    const random = Math.floor(Math.random() * 10000000000).toString().padStart(10, '0');
    if (met === 'bca') setNomorVA(`11739 08${random}`);
    else if (met === 'mandiri') setNomorVA(`88608 08${random}`);
    else if (met === 'bri') setNomorVA(`12888 08${random}`);
    else setNomorVA('Silakan ikuti instruksi');
  };

  const handleMetodeChange = (met) => {
    setMetode(met);
    generateVA(met);
  };

  const handleBayar = async () => {
    const berhasil = Math.random() > 0.3;
    if (!berhasil) {
      alert('Pembayaran tertunda. Silakan coba lagi.');
      return;
    }

    const invoice = `HEL/VI/${id}${Date.now()}`;
    const pesanan = {
      user_id: user.id,
      kursus_id: kursus.id,
      judul: kursus.judul,
      harga: kursus.harga,
      total_harga: kursus.harga + 7000,
      invoice,
      tanggal: new Date().toISOString(),
      status: 'berhasil',
    };
    await createPesanan(pesanan);

    // Tambahkan ke kelas saya
    await addKelasSaya({
      user_id: user.id,
      kursus_id: kursus.id,
      judul: kursus.judul,
      instruktur: kursus.instruktur,
      deskripsi: kursus.deskripsi,
      modul_total: 10, // dummy
      modul_selesai: 0,
      progress: 0,
      status: 'berjalan',
    });

    navigate('/pembayaran-berhasil');
  };

  const formatWaktu = () => {
    const menit = Math.floor(waktu / 60);
    const detik = waktu % 60;
    return `${menit.toString().padStart(2, '0')}:${detik.toString().padStart(2, '0')}`;
  };

  if (loading) return <div>Loading...</div>;
  if (!kursus) return <div>Kursus tidak ditemukan</div>;

  return (
    <>
      <Header />
      <section className="halaman-checkout">
        <div className="kontainer">
          <div className="progress-checkout">
            <div className="step-checkout aktif"><span className="step-number">1</span><span className="step-label">Pilih Metode</span></div>
            <div className="step-checkout"><span className="step-number">2</span><span className="step-label">Bayar</span></div>
            <div className="step-checkout"><span className="step-number">3</span><span className="step-label">Selesai</span></div>
          </div>
          <div className="timer-checkout">
            <i className="fas fa-clock"></i> Selesaikan pemesanan dalam <span>{formatWaktu()}</span>
          </div>
          <div className="grid-checkout">
            <div className="kolom-kiri-checkout">
              <h2>Metode Pembayaran</h2>
              <div className="metode-pembayaran-item aktif">
                <div className="header-metode">
                  <i className={`fas ${metode === 'bca' ? 'fa-university' : 'fa-wallet'}`}></i>
                  <div>
                    <h4>Bayar Melalui {metode === 'bca' ? 'Virtual Account BCA' : metode}</h4>
                    <div className="nomor-va">
                      <span>{nomorVA}</span>
                      <button className="tombol-salin" onClick={() => { navigator.clipboard.writeText(nomorVA.replace(/\s/g, '')); alert('Tersalin'); }}>Salin</button>
                    </div>
                  </div>
                </div>
                <div className="tata-cara-pembayaran">
                  {/* Instruksi sederhana */}
                  <p>Ikuti petunjuk di aplikasi bank Anda.</p>
                </div>
              </div>
              <div className="pilihan-metode-lain">
                <h4>Ganti Metode Pembayaran</h4>
                <div className="grid-metode-lain">
                  {['bca', 'mandiri', 'bri', 'gopay', 'ovo', 'dana'].map((m) => (
                    <div
                      key={m}
                      className={`metode-lain-item ${metode === m ? 'aktif' : ''}`}
                      onClick={() => handleMetodeChange(m)}
                    >
                      <i className={`fas ${m === 'gopay' || m === 'ovo' || m === 'dana' ? 'fa-wallet' : 'fa-university'}`}></i>
                      <span>{m.toUpperCase()}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="kolom-kanan-checkout">
              <h2>Ringkasan Pesanan</h2>
              <div className="ringkasan-checkout">
                <div className="item-ringkasan"><span>{kursus.judul}</span><span>{formatRupiah(kursus.harga)}</span></div>
                <div className="item-ringkasan"><span>Biaya Admin</span><span>Rp 7.000</span></div>
                <div className="total-ringkasan"><span>Total Pembayaran</span><span>{formatRupiah(kursus.harga + 7000)}</span></div>
              </div>
              <button className="tombol-bayar-checkout" onClick={handleBayar}>Bayar Sekarang</button>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Checkout;