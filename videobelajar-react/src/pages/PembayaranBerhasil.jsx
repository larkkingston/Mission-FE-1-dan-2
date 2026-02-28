import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const PembayaranBerhasil = () => {
  const navigate = useNavigate();

  return (
    <>
      <Header />
      <section className="halaman-pembayaran-status">
        <div className="kontainer">
          <div className="kartu-status-pembayaran">
            <div className="icon-status berhasil"><i className="fas fa-check-circle"></i></div>
            <h2>Pembayaran Berhasil!</h2>
            <p>Silakan cek email kamu untuk informasi lebih lanjut. Hubungi kami jika ada kendala.</p>
            <div className="detail-pesanan-status">
              <div className="item-detail-status"><span>No. Invoice</span><span>HEL/VI/123456</span></div>
              <div className="item-detail-status"><span>Waktu Pembayaran</span><span>{new Date().toLocaleString('id-ID')}</span></div>
              <div className="item-detail-status"><span>Total Pembayaran</span><span className="total-pembayaran-status">Rp 774.500</span></div>
            </div>
            <div className="aksi-status-pembayaran">
              <button className="tombol-lihat-detail" onClick={() => navigate('/pesanan-saya')}>Lihat Detail Pesanan</button>
              <button className="tombol-ke-kelas" onClick={() => navigate('/kelas-saya')}>Mulai Belajar Sekarang</button>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default PembayaranBerhasil;