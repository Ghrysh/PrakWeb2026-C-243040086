// app/ukm/layout.js
export default function UkmLayout({ children }) {
  return (
    <section className="space-y-6">
      <div className="rounded-xl border border-slate-300 bg-slate-100 px-5 py-4">
        <p className="text-sm font-semibold text-slate-900">
          Info Pendaftaran UKM — Mahasiswa dapat mengikuti maksimal 2 UKM aktif pada semester berjalan dengan membawa KTM.
        </p>
        <p className="mt-1 text-xs text-slate-600">
          Banner informasi ini dirender melalui Nested Layout (app/ukm/layout.js) sehingga otomatis tampil di halaman direktori maupun detail UKM.
        </p>
      </div>

      {children}
    </section>
  );
}
