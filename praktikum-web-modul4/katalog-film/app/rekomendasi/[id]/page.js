import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function DetailRekomendasiPage({ params }) {
  const { id } = await params;

  const res = await fetch(`https://ghibliapi.vercel.app/films/${id}`, {
    cache: 'no-store',
  });

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error('Gagal mengambil detail film dari API publik.');
  }

  const film = await res.json();

  if (!film || !film.id) {
    notFound();
  }

  return (
    <section className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <span className="text-xs font-bold uppercase text-stone-500">
            {film.director} &bull; Skor RT: {film.rt_score}/100
          </span>
          <h1 className="mt-1 text-2xl font-bold text-stone-900">{film.title}</h1>
          <p className="mt-1 text-sm text-stone-600">
            Judul Asli: {film.original_title} | Rilis: {film.release_date} | Durasi: {film.running_time} menit
          </p>
        </div>
        <Link href="/rekomendasi" className="text-sm font-semibold underline text-stone-800">
          Kembali ke Rekomendasi
        </Link>
      </div>

      <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm space-y-3">
        <h2 className="text-base font-bold text-stone-900">Sinopsis Film</h2>
        <p className="text-sm leading-relaxed text-stone-700">{film.description}</p>
        <p className="text-xs text-stone-500 pt-2 border-t border-stone-100">
          Produser: {film.producer}
        </p>
      </div>
    </section>
  );
}
