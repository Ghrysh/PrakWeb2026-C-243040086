import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function DetailInspirasiPage({ params }) {
  const { id } = await params;

  const res = await fetch(`https://dummyjson.com/recipes/${id}`, {
    cache: 'no-store',
  });

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error('Gagal mengambil detail resep dari API publik DummyJSON.');
  }

  const resep = await res.json();

  if (!resep || !resep.id) {
    notFound();
  }

  return (
    <section className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <span className="text-xs font-bold uppercase text-stone-500">
            {resep.cuisine} • Rating: {resep.rating}
          </span>
          <h1 className="mt-1 text-2xl font-bold text-stone-900">{resep.name}</h1>
          <p className="mt-1 text-sm text-stone-600">
            Persiapan: {resep.prepTimeMinutes} menit | Masak: {resep.cookTimeMinutes} menit | Porsi: {resep.servings} | Level: {resep.difficulty}
          </p>
        </div>
        <Link href="/inspirasi" className="text-sm font-semibold underline text-stone-800">
          Kembali ke Inspirasi Resep
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-bold text-stone-900 mb-3">Daftar Bahan (Ingredients)</h2>
          <ul className="list-disc list-inside space-y-1.5 text-sm text-stone-700">
            {resep.ingredients?.map((bahan, idx) => (
              <li key={idx}>{bahan}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-bold text-stone-900 mb-3">Cara Membuat (Instructions)</h2>
          <ol className="list-decimal list-inside space-y-2 text-sm text-stone-700">
            {resep.instructions?.map((langkah, idx) => (
              <li key={idx}>{langkah}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
