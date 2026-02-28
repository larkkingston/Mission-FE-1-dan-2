import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer>
      <div className="kontainer">
        <div className="konten-footer">
          <div className="bagian-footer">
            <h3>videobelajar</h3>
            <p>Gali Potensi Anda Melalui Pembelajaran Video di videobelajar!</p>
            <p>Jl. Usman Effendi No. 501 Lowokwaru, Malang</p>
            <p>+62-877-7723-1234</p>
            <div className="tautan-sosial">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
            </div>
          </div>
          <div className="bagian-footer">
            <h3>Kategori</h3>
            <ul>
              <li><Link to="/kelas?kategori=teknologi">Digital & Teknologi</Link></li>
              <li><Link to="/kelas?kategori=pemasaran">Pemasaran</Link></li>
              <li><Link to="/kelas?kategori=bisnis">Manajemen Bisnis</Link></li>
              <li><Link to="/kelas?kategori=pengembangan-diri">Pengembangan Diri</Link></li>
              <li><Link to="/kelas?kategori=desain">Desain</Link></li>
            </ul>
          </div>
          <div className="bagian-footer">
            <h3>Perusahaan</h3>
            <ul>
              <li><Link to="/tentang">Tentang Kami</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/kebijakan-privasi">Kebijakan Privasi</Link></li>
              <li><Link to="/syarat-ketentuan">Syarat & Ketentuan</Link></li>
              <li><Link to="/bantuan">Bantuan</Link></li>
            </ul>
          </div>
          <div className="bagian-footer">
            <h3>Komunitas</h3>
            <ul>
              <li><Link to="/tips-sukses">Tips Sukses</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/forum">Forum Diskusi</Link></li>
              <li><Link to="/event">Event</Link></li>
            </ul>
          </div>
        </div>
        <div className="bawah-footer">
          <p>&copy; 2024 videobelajar. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;