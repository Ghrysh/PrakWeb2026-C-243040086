const dataAwal = [
  { id: 1, judul: 'Interstellar', genre: 'Sci-Fi', tahun: 2014, sudahDitonton: true },
  { id: 2, judul: 'Spirited Away', genre: 'Animasi', tahun: 2001, sudahDitonton: true },
  { id: 3, judul: 'Parasite', genre: 'Drama', tahun: 2019, sudahDitonton: false },
];

if (!globalThis.daftarFilmStore) {
  globalThis.daftarFilmStore = [...dataAwal];
}

export function getSemuaFilm() {
  return globalThis.daftarFilmStore;
}

export function setSemuaFilm(daftarBaru) {
  globalThis.daftarFilmStore = daftarBaru;
}
