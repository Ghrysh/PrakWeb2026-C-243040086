// app/tentang/page.js
import Link from 'next/link';

export default function TentangPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Tentang RuangUKM</h1>
        <p className="mt-2 text-slate-600">
          RuangUKM adalah portal informasi terpusat yang memudahkan mahasiswa
          mengenal profil, jadwal latihan, serta proses pendaftaran organisasi
          dan Unit Kegiatan Mahasiswa di lingkungan kampus.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Syarat Pendaftaran Anggota</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li>Mahasiswa aktif semester 1 hingga semester 5</li>
            <li>Memiliki Kartu Tanda Mahasiswa (KTM) aktif</li>
            <li>Mengisi formulir peminatan pada halaman detail UKM</li>
            <li>Mengikuti sesi orientasi anggota baru</li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Sekretariat Kemahasiswaan</h2>
          <p className="mt-2 text-sm text-slate-600">
            Gedung Student Center Lt. 1, Jl. Dr. Setiabudi No.193, Gegerkalong,
            Kec. Sukasari, Kota Bandung, Jawa Barat 40153.
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Email: kemahasiswaan@unpas.ac.id
          </p>
        </div>
      </div>

      <Link
        href="/ukm"
        className="inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
      >
        Lihat Direktori UKM
      </Link>
    </div>
  );
}
