// app/not-found.js
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
      <p className="text-4xl font-bold text-slate-900">404</p>
      <h1 className="mt-3 text-xl font-bold text-slate-900">
        Halaman atau UKM Tidak Ditemukan
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        Maaf, alamat rute yang kamu akses tidak tersedia atau data UKM yang dicari tidak terdaftar di direktori kampus.
      </p>
      <Link
        href="/ukm"
        className="mt-6 inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
      >
        Kembali ke Direktori UKM
      </Link>
    </div>
  );
}
