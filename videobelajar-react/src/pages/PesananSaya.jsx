import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { getPesananByUser } from '../services/api/pesanan';
import { formatRupiah } from '../utils/helpers';

const PesananSaya = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [pesanan, setPesanan] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      getPesananByUser(user.id)
        .then(data => setPesanan(data))
        .catch(err => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [user]);

  if (loading) return <div>Loading...</div>;

  return (
    <>
      <Header />
      <section className="halaman-pesanan-saya">
        <div className="kontainer">
          <h1 className="judul-bagian">Pesanan Saya</h1>
          <div className="daftar-pesanan-saya">
            {pesanan.length === 0 ? (
              <p className="teks-tengah">Belum ada pesanan.</p>
            ) : (
              pesanan.map((p) => (
                <div key={p.id} className="kartu-pesanan-baru">
                  <div className="header-pesanan-baru">
                    <div className="info-invoice">
                      <span className="invoice-nomor">{p.invoice}</span>
                      <span>{new Date(p.tanggal).toLocaleDateString('id-ID')}</span>
                    </div>
                    <span className={`status-pesanan-baru status-${p.status}`}>{p.status}</span>
                  </div>
                  <div className="konten-pesanan-baru">
                    <h4 className="judul-kursus-pesanan">{p.judul}</h4>
                    <div className="detail-harga-pesanan">
                      <div className="harga-kursus-pesanan">
                        <span className="label-harga-pesanan">Harga</span>
                        <span className="nilai-harga-pesanan">{formatRupiah(p.harga)}</span>
                      </div>
                      <div className="total-pembayaran-pesanan">
                        <span className="label-total-pesanan">Total</span>
                        <span className="nilai-total-pesanan">{formatRupiah(p.total_harga)}</span>
                      </div>
                    </div>
                    <div className="aksi-pesanan-baru">
                      <button className="tombol-lihat-kelas" onClick={() => navigate(`/belajar/${p.kursus_id}`)}>
                        Mulai Belajar
                      </button>
                    </div>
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

export default PesananSaya;