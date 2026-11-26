// app/kontak/page.js
import Link from 'next/link';

export default function KontakPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Kontak &amp; Layanan</h1>
        <p className="mt-2 text-slate-600">
          Hubungi pustakawan BacaKampus untuk informasi ketersediaan koleksi,
          perpanjangan masa pinjam, atau usulan pengadaan buku referensi baru.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Jam Layanan Perpustakaan</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li>Senin - Jumat: 08.00 - 17.00 WIB</li>
            <li>Sabtu: 09.00 - 14.00 WIB</li>
            <li>Istirahat Siang: 12.00 - 13.00 WIB</li>
            <li>Minggu &amp; Hari Libur Nasional: Tutup</li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Kontak Pustakawan</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li>Pustakawan: Rina Kartika, S.I.Ptk.</li>
            <li>Email: bacakampus@tif.unpas.ac.id</li>
            <li>WhatsApp Layanan: +62 812-2345-6789</li>
            <li>Ruang Layanan: Gedung Teknik Informatika Lt. 1</li>
          </ul>
        </div>
      </div>

      <Link
        href="/buku"
        className="inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
      >
        Kembali ke Katalog Buku
      </Link>
    </div>
  );
}
