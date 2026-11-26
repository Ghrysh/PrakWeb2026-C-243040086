// components/TombolDaftar.jsx
'use client';

import { useState } from 'react';

export default function TombolDaftar({ namaUkm }) {
  const [terdaftar, setTerdaftar] = useState(false);
  const [jumlahPeminat, setJumlahPeminat] = useState(14);

  function handleKlik() {
    if (terdaftar) {
      setTerdaftar(false);
      setJumlahPeminat((prev) => prev - 1);
    } else {
      setTerdaftar(true);
      setJumlahPeminat((prev) => prev + 1);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <button
        type="button"
        onClick={handleKlik}
        className={`cursor-pointer rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
          terdaftar
            ? 'bg-emerald-600 text-white hover:bg-emerald-700'
            : 'border border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white'
        }`}
      >
        {terdaftar ? '✓ Terdaftar di Minat UKM' : '+ Daftar Minat UKM'}
      </button>

      <span className="text-sm text-slate-600">
        {jumlahPeminat} mahasiswa berminat bergabung di <strong>{namaUkm}</strong>
      </span>
    </div>
  );
}
