import React from 'react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="hero">
      <div className="kontainer">
        <div className="konten-hero">
          <h1>Revolusi Pembelajaran: Temukan Ilmu Baru melalui Platform Video Interaktif!</h1>
          <p>Temukan ilmu baru yang menarik dan mendalam melalui koleksi video pembelajaran berkualitas tinggi. Tidak hanya itu, Anda juga dapat berpartisipasi dalam latihan interaktif yang akan meningkatkan pemahaman Anda.</p>
          <button className="tombol-utama" onClick={() => navigate('/kelas')}>
            Temukan Video Course untuk Dipelajari!
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;