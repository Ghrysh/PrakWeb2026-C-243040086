'use client';

import { useEffect, useState } from 'react';

const GENRE_LIST = ['Semua', 'Sci-Fi', 'Animasi', 'Drama', 'Aksi'];

export default function KatalogFilmClient() {
  const [daftarFilm, setDaftarFilm] = useState([]);
  const [cari, setCari] = useState('');
  const [filterGenre, setFilterGenre] = useState('Semua');
  const [judul, setJudul] = useState('');
  const [genre, setGenre] = useState('Drama');
  const [tahun, setTahun] = useState('');
  const [editId, setEditId] = useState(null);
  const [editTahun, setEditTahun] = useState('');
  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState('');

  async function muatFilm(kata = cari, gnr = filterGenre) {
    setLoading(true);
    setPesanError('');
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set('cari', kata.trim());
      if (gnr !== 'Semua') params.set('genre', gnr);
      const res = await fetch(`/api/film?${params.toString()}`);
      if (!res.ok) throw new Error('Gagal memuat daftar film.');
      const json = await res.json();
      setDaftarFilm(json.data);
    } catch (err) {
      setPesanError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    async function ambilAwal() {
      try {
        const res = await fetch('/api/film');
        if (!res.ok) throw new Error('Gagal memuat daftar film.');
        const json = await res.json();
        setDaftarFilm(json.data);
      } catch (err) {
        setPesanError(err.message);
      } finally {
        setLoading(false);
      }
    }
    ambilAwal();
  }, []);

  async function handleTambah(e) {
    e.preventDefault();
    setPesanError('');
    const res = await fetch('/api/film', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ judul, genre, tahun: Number(tahun) }),
    });
    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal menambahkan film.');
      return;
    }
    setJudul('');
    setTahun('');
    muatFilm(cari, filterGenre);
  }

  async function handleToggleTonton(film) {
    await fetch(`/api/film/${film.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sudahDitonton: !film.sudahDitonton }),
    });
    muatFilm(cari, filterGenre);
  }

  async function handleSimpanTahun(id) {
    setPesanError('');
    const tahunBaru = Number(editTahun);
    if (!tahunBaru || tahunBaru < 1900 || tahunBaru > 2030) {
      setPesanError('Tahun rilis harus di antara 1900 hingga 2030.');
      return;
    }
    const res = await fetch(`/api/film/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tahun: tahunBaru }),
    });
    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal memperbarui tahun rilis.');
      return;
    }
    setEditId(null);
    setEditTahun('');
    muatFilm(cari, filterGenre);
  }

  async function handleHapus(id) {
    await fetch(`/api/film/${id}`, { method: 'DELETE' });
    muatFilm(cari, filterGenre);
  }

  const totalDitonton = daftarFilm.filter((f) => f.sudahDitonton).length;

  return (
    <div className="space-y-6">
      {/* Ringkasan KPI */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Katalog Film &amp; Watchlist CineKampus</h1>
          <p className="text-sm text-stone-600">
            Kelola daftar tontonan film melalui Route Handler /api/film.
          </p>
        </div>
        <div className="flex gap-3">
          <div className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-center">
            <div className="text-lg font-bold text-stone-900">{daftarFilm.length}</div>
            <div className="text-[11px] font-semibold text-stone-500">TOTAL FILM</div>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-center">
            <div className="text-lg font-bold text-stone-900">{totalDitonton}</div>
            <div className="text-[11px] font-semibold text-stone-500">DITONTON</div>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-center">
            <div className="text-lg font-bold text-stone-900">{daftarFilm.length - totalDitonton}</div>
            <div className="text-[11px] font-semibold text-stone-500">WATCHLIST</div>
          </div>
        </div>
      </div>

      {/* Form Tambah Film */}
      <form onSubmit={handleTambah} className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm space-y-3">
        <h2 className="text-sm font-bold text-stone-900">Tambah Film Baru (POST /api/film)</h2>
        <div className="grid gap-3 md:grid-cols-4">
          <input
            type="text"
            placeholder="Judul film (mis. Inception)"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
            className="rounded-lg border border-stone-300 bg-stone-50 px-3 py-2 text-sm"
          />
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className="rounded-lg border border-stone-300 bg-stone-50 px-3 py-2 text-sm"
          >
            <option value="Drama">Drama</option>
            <option value="Sci-Fi">Sci-Fi</option>
            <option value="Animasi">Animasi</option>
            <option value="Aksi">Aksi</option>
          </select>
          <input
            type="number"
            placeholder="Tahun rilis (mis. 2010)"
            value={tahun}
            onChange={(e) => setTahun(e.target.value)}
            className="rounded-lg border border-stone-300 bg-stone-50 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-800"
          >
            + Simpan Film
          </button>
        </div>
      </form>

      {/* Pencarian & Filter Genre */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 gap-2">
          <input
            type="text"
            placeholder="Cari judul film..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            className="flex-1 rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
          />
          <button
            onClick={() => muatFilm(cari, filterGenre)}
            className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white"
          >
            Cari
          </button>
        </div>
        <div className="flex gap-1.5">
          {GENRE_LIST.map((gnr) => (
            <button
              key={gnr}
              onClick={() => { setFilterGenre(gnr); muatFilm(cari, gnr); }}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold border ${
                filterGenre === gnr
                  ? 'bg-stone-900 text-white border-stone-900'
                  : 'bg-white text-stone-700 border-stone-300'
              }`}
            >
              {gnr}
            </button>
          ))}
        </div>
      </div>

      {pesanError && (
        <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {pesanError}
        </p>
      )}

      {/* Daftar Kartu Film */}
      {loading ? (
        <p className="text-sm text-stone-500">Memuat data dari /api/film...</p>
      ) : daftarFilm.length === 0 ? (
        <p className="text-sm text-stone-500">Tidak ada film yang cocok.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {daftarFilm.map((film) => (
            <div key={film.id} className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-stone-500">{film.genre}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    film.sudahDitonton ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {film.sudahDitonton ? 'Sudah Ditonton' : 'Watchlist'}
                  </span>
                </div>
                <h3 className="mt-1 text-base font-bold text-stone-900">{film.judul}</h3>
                {editId === film.id ? (
                  <div className="mt-2 flex items-center gap-2">
                    <input
                      type="number"
                      value={editTahun}
                      onChange={(e) => setEditTahun(e.target.value)}
                      className="w-28 rounded-lg border border-stone-300 bg-stone-50 px-2.5 py-1 text-sm"
                      placeholder="Tahun"
                    />
                    <button
                      onClick={() => handleSimpanTahun(film.id)}
                      className="rounded-lg bg-stone-900 px-3 py-1 text-xs font-semibold text-white hover:bg-stone-800"
                    >
                      Simpan
                    </button>
                    <button
                      onClick={() => { setEditId(null); setEditTahun(''); }}
                      className="rounded-lg border border-stone-300 px-3 py-1 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                    >
                      Batal
                    </button>
                  </div>
                ) : (
                  <p className="text-sm font-semibold text-stone-700">
                    Tahun Rilis: {film.tahun}
                  </p>
                )}
              </div>
              <div className="flex flex-wrap gap-2 border-t border-stone-100 pt-3">
                <button
                  onClick={() => handleToggleTonton(film)}
                  className="rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-50"
                >
                  {film.sudahDitonton ? 'Pindah Watchlist (PATCH)' : 'Tandai Ditonton (PATCH)'}
                </button>
                <button
                  onClick={() => { setEditId(film.id); setEditTahun(String(film.tahun)); }}
                  className="rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-50"
                >
                  Edit Tahun (PATCH)
                </button>
                <button
                  onClick={() => handleHapus(film.id)}
                  className="rounded-lg bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                >
                  Hapus (DELETE)
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
