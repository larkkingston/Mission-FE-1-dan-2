import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import useAuth from '../hooks/useAuth';
import { getKursusById } from '../services/api/kursus';
import { getKursus } from '../services/api/kursus'; // untuk rekomendasi
import { formatRupiah, generateBintang } from '../utils/helpers';

// Data dummy review (nanti bisa dari DB)
const dataReviewKursus = {
  1: [
    { nama: 'Gregorius Edrik Lawanto', alumni: 'Alumni Batch 2', review: 'Kursus ini sangat membantu...', rating: 4.5, tanggal: '15 Januari 2024' }
  ],
  6: [
    { nama: 'Budi Santoso', alumni: 'Alumni Batch 5', review: 'Materi lengkap...', rating: 4.8, tanggal: '20 Februari 2024' }
  ]
};

const DetailKelas = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [kursus, setKursus] = useState(null);
  const [rekomendasi, setRekomendasi] = useState([]);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getKursusById(id);
        setKursus(data);
        // Ambil rekomendasi berdasarkan kategori yang sama
        const all = await getKursus();
        const rek = all.filter(k => k.kategori === data.kategori && k.id !== data.id).slice(0, 3);
        setRekomendasi(rek);
        setReviews(dataReviewKursus[data.id] || []);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, [id]);

  if (!kursus) return <div>Loading...</div>;

  const handleBeli = () => {
    if (!user) {
      navigate('/login');
    } else {
      navigate(`/checkout/${kursus.id}`);
    }
  };

  return (
    <>
      <Header />
      <section className="halaman-detail-kelas">
        <div className="kontainer">
          <div className="breadcrumb">
            <Link to="/">Beranda</Link> / <Link to="/kelas">Kelas</Link> / <span>{kursus.judul}</span>
          </div>
          <div className="header-detail-kelas">
            <h1>{kursus.judul}</h1>
            <div className="meta-detail-kelas">
              <div className="rating-detail-kelas">
                {generateBintang(kursus.rating)} <span>{kursus.rating} ({kursus.jumlah_rating} ulasan)</span>
              </div>
              <div className="durasi-detail-kelas">
                <i className="fas fa-clock"></i> <span>{kursus.durasi} jam</span>
              </div>
              <div className="peserta-detail-kelas">
                <i className="fas fa-users"></i> <span>{kursus.jumlah_rating * 10} peserta</span> {/* dummy */}
              </div>
            </div>
          </div>
          <div className="grid-detail-kelas">
            <div className="kolom-kiri-detail">
              <div className="video-preview-detail">
                <div className="video-wrapper">
                  <div className="thumbnail-video">
                    <img src={kursus.gambar} alt="Preview" />
                    <button className="tombol-play-video" onClick={() => alert('Fitur video coming soon')}>
                      <i className="fas fa-play"></i>
                    </button>
                  </div>
                </div>
              </div>
              <div className="deskripsi-lengkap-detail">
                <h3>Deskripsi</h3>
                <div>{kursus.deskripsi}</div>
              </div>
              <div className="yang-dipelajari-detail">
                <h3>Kamu akan Mempelajari</h3>
                <ul id="list-yang-dipelajari">
                  <li>Introduction to Course</li>
                  <li>The basics of user experience design</li>
                  <li>Jobs in the field of user experience</li>
                </ul>
              </div>
              <div className="rating-review-detail">
                <h3>Rating dan Review</h3>
                <div className="rating-rata-detail">
                  <div className="nilai-rata-rata">
                    <span className="angka-rata">{kursus.rating}</span>
                    <div className="bintang-rata">{generateBintang(kursus.rating)}</div>
                    <span className="total-rating">{kursus.jumlah_rating} ulasan</span>
                  </div>
                </div>
                <div id="daftar-review-detail">
                  {reviews.map((rev, idx) => (
                    <div key={idx} className="kartu-review-detail">
                      <div className="header-review">
                        <div className="info-reviewer">
                          <h5>{rev.nama}</h5>
                          <span className="alumni-review">{rev.alumni}</span>
                        </div>
                        <div className="rating-review">
                          {generateBintang(rev.rating)}
                          <span className="tanggal-review">{rev.tanggal}</span>
                        </div>
                      </div>
                      <div className="konten-review">
                        <p>{rev.review}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="kolom-kanan-detail">
              <div className="kartu-pembelian-detail">
                <div className="harga-detail-kelas">
                  <div className="harga-promo">{formatRupiah(kursus.harga)}</div>
                  <div className="harga-asli">{formatRupiah(kursus.harga * 2)}</div>
                  <div className="diskon-badge">50%</div>
                </div>
                <div className="waktu-promo">
                  <i className="fas fa-clock"></i> Penawaran khusus tersisa 2 hari lagi!
                </div>
                <div className="fitur-termasuk-detail">
                  <h4>Kelas ini Sudah Termasuk</h4>
                  <ul>
                    <li><i className="fas fa-check"></i> Ujian Akhir</li>
                    <li><i className="fas fa-check"></i> 49 Video</li>
                    <li><i className="fas fa-check"></i> Sertifikat</li>
                  </ul>
                </div>
                <div className="bahasa-pengantar-detail">
                  <h4>Bahasa Pengantar</h4>
                  <div className="bahasa-item"><i className="fas fa-language"></i> Bahasa Indonesia</div>
                </div>
                <button className="tombol-beli-detail" onClick={handleBeli}>Beli Sekarang</button>
                <button className="tombol-keranjang-detail" onClick={() => alert('Fitur keranjang coming soon')}>
                  <i className="fas fa-shopping-cart"></i> Tambah ke Keranjang
                </button>
                <div className="jaminan-detail">
                  <i className="fas fa-shield-alt"></i> Garansi 30 hari uang kembali
                </div>
              </div>
              <div className="instruktur-detail">
                <h4>Belajar bersama Tutor Professional</h4>
                <div className="kartu-instruktur-detail">
                  <div className="foto-instruktur-detail">
                    <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(kursus.instruktur)}&background=556B2F&color=fff`} alt="Instructor" />
                  </div>
                  <div className="info-instruktur-detail">
                    <h5>{kursus.instruktur}</h5>
                    <p className="pekerjaan-instruktur-detail">{kursus.pekerjaan}</p>
                    <p className="deskripsi-instruktur-detail">Instruktur berpengalaman di bidangnya.</p>
                  </div>
                </div>
              </div>
              <div className="rekomendasi-detail">
                <h4>Video Pembelajaran Terkait lainnya</h4>
                <p className="subjudul-rekomendasi">Ekspansi Pengetahuan Anda dengan Rekomendasi Spesial Kami!</p>
                <div id="daftar-rekomendasi-detail">
                  {rekomendasi.map((rek) => (
                    <div key={rek.id} className="kartu-rekomendasi-detail" onClick={() => navigate(`/kelas/${rek.id}`)}>
                      <h5>{rek.judul}</h5>
                      <div className="instruktur-rekomendasi"><i className="fas fa-user"></i> {rek.instruktur}</div>
                      <div className="rating-rekomendasi">{generateBintang(rek.rating)} ({rek.jumlah_rating})</div>
                      <div className="harga-rekomendasi">{formatRupiah(rek.harga)}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default DetailKelas;