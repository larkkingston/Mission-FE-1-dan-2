import React from 'react';

const KategoriFilter = ({ aktifKategori, setKategori }) => {
  const kategoriList = [
    { id: 'semua', label: 'Semua Kelas' },
    { id: 'pemasaran', label: 'Pemasaran' },
    { id: 'desain', label: 'Desain' },
    { id: 'pengembangan-diri', label: 'Pengembangan Diri' },
    { id: 'bisnis', label: 'Bisnis' },
  ];

  return (
    <div className="filter-kategori">
      {kategoriList.map((kat) => (
        <div
          key={kat.id}
          className={`filter-kategori-item ${aktifKategori === kat.id ? 'aktif' : ''}`}
          onClick={() => setKategori(kat.id)}
        >
          {kat.label}
        </div>
      ))}
    </div>
  );
};

export default KategoriFilter;