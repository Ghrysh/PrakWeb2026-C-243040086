import Link from 'next/link';

export default async function HalamanRekomendasi() {
  const res = await fetch('https://ghibliapi.vercel.app/films?limit=6', {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Gagal mengambil data dari API publik Studio Ghibli.');
  }

  const daftarFilm = await res.json();

  return (
    <section className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">
            Rekomendasi Film Animasi (API Publik Gratis)
          </h1>
          <p className="text-sm text-stone-600">
            Data diambil langsung di Server Component dari ghibliapi.vercel.app/films.
          </p>
        </div>
        <Link href="/" className="text-sm font-semibold underline text-stone-800">
          Kembali ke Katalog Film
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {daftarFilm.map((film) => (
          <article key={film.id} className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm flex flex-col justify-between gap-2">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-stone-500">
                <span>{film.director}</span>
                <span>Skor: {film.rt_score}/100</span>
              </div>
              <h2 className="mt-1 text-base font-bold text-stone-900">{film.title}</h2>
              <p className="mt-1 text-xs text-stone-600">
                Rilis: {film.release_date} | Durasi: {film.running_time} menit
              </p>
            </div>
            <div className="pt-2 border-t border-stone-100">
              <Link
                href={`/rekomendasi/${film.id}`}
                className="text-xs font-semibold text-stone-800 underline hover:text-stone-950"
              >
                Lihat Sinopsis &amp; Detail &rarr;
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
