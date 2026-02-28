export const formatRupiah = (angka) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(angka);
};

export const formatTanggal = (tanggal) => {
  const options = { day: 'numeric', month: 'long', year: 'numeric' };
  return new Date(tanggal).toLocaleDateString('id-ID', options);
};

export const generateBintang = (rating) => {
  let bintang = '';
  const ratingBulat = Math.floor(rating);
  const adaSetengah = rating % 1 !== 0;

  for (let i = 1; i <= 5; i++) {
    if (i <= ratingBulat) {
      bintang += '<i class="fas fa-star"></i>';
    } else if (adaSetengah && i === ratingBulat + 1) {
      bintang += '<i class="fas fa-star-half-alt"></i>';
    } else {
      bintang += '<i class="far fa-star"></i>';
    }
  }
  return bintang;
};