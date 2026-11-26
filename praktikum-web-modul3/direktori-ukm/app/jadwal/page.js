// app/jadwal/page.js
import Link from 'next/link';
import { daftarUkm } from '@/data/ukm';

export default function JadwalPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Jadwal Kegiatan Rutin</h1>
        <p className="mt-2 text-slate-600">
          Berikut adalah jadwal latihan mingguan dan pertemuan rutin dari setiap
          Unit Kegiatan Mahasiswa yang aktif pada semester ini.
        </p>
      </div>

      <div className="space-y-3">
        {daftarUkm.map((ukm) => (
          <div
            key={ukm.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-xl">
                {ukm.ikon}
              </span>
              <div>
                <h2 className="font-semibold text-slate-900">{ukm.nama}</h2>
                <p className="text-xs text-slate-500">{ukm.lokasiSekretariat}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700">
                {ukm.jadwalLatihan}
              </span>
              <Link
                href={`/ukm/${ukm.id}`}
                className="text-xs font-semibold text-slate-900 hover:underline"
              >
                Detail &rarr;
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
