import React from 'react';

const Newsletter = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Fitur newsletter dalam pengembangan');
  };

  return (
    <section className="newsletter">
      <div className="kontainer">
        <div className="header-newsletter">NEWSLETTER</div>
        <h2>Mau Belajar Lebih Banyak?</h2>
        <p>Daftarkan dirimu untuk mendapatkan informasi terbaru dan penawaran spesial dari program-program terbaik videobelajar</p>
        <form className="form-newsletter" onSubmit={handleSubmit}>
          <input type="email" className="input-newsletter" placeholder="Masukkan Emailmu" required />
          <button type="submit" className="tombol-newsletter">Subscribe</button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;