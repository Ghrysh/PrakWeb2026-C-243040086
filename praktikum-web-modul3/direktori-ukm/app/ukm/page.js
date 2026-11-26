// app/ukm/page.js
import { daftarUkm } from '@/data/ukm';
import FilterUkm from '@/components/FilterUkm';

export default function DirektoriUkmPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Direktori UKM Kampus</h1>
      <p className="mt-1 text-sm text-slate-600">
        Pilih kategori atau klik salah satu UKM di bawah untuk melihat jadwal latihan dan lokasi sekretariatnya.
      </p>

      <FilterUkm daftarUkm={daftarUkm} />
    </div>
  );
}
