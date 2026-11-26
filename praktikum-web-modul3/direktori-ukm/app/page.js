// app/page.js
import Link from 'next/link';
import { daftarUkm } from '@/data/ukm';

export default function HomePage() {
  const ukmUnggulan = daftarUkm.slice(0, 3);

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-slate-900 p-8 text-white shadow-sm">
        <span className="inline-block rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200">
          Portal Kemahasiswaan Universitas Pasundan
        </span>
        <h1 className="mt-4 text-3xl font-bold leading-tight">
          Selamat Datang di RuangUKM
        </h1>
        <p className="mt-3 max-w-xl text-slate-300">
          Temukan Unit Kegiatan Mahasiswa di bidang teknologi, seni budaya,
          olahraga, dan sosial. Cek jadwal latihan serta lokasi sekretariat
          sebelum mendaftarkan diri.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/ukm"
            className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
          >
            Jelajahi Direktori UKM
          </Link>
          <Link
            href="/jadwal"
            className="rounded-lg border border-slate-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Lihat Jadwal Kegiatan
          </Link>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">UKM Unggulan Kampus</h2>
          <Link
            href="/ukm"
            className="text-sm font-medium text-slate-700 hover:underline"
          >
            Semua UKM &rarr;
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {ukmUnggulan.map((ukm) => (
            <Link
              key={ukm.id}
              href={`/ukm/${ukm.id}`}
              className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-400 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-2xl">
                {ukm.ikon}
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">
                {ukm.nama}
              </h3>
              <p className="mt-1 text-xs text-slate-500">{ukm.pembina}</p>
              <span className="mt-3 inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                {ukm.kategori}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
