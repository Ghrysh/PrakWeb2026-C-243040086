import { NextResponse } from 'next/server';
import { getSemuaFilm } from '@/lib/filmStore';

// GET /api/film
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get('cari') || '').trim().toLowerCase();
  const genre = (searchParams.get('genre') || '').trim();

  let hasil = getSemuaFilm();

  if (kataKunci) {
    hasil = hasil.filter((f) => f.judul.toLowerCase().includes(kataKunci));
  }
  if (genre && genre !== 'Semua') {
    hasil = hasil.filter((f) => f.genre.toLowerCase() === genre.toLowerCase());
  }

  return NextResponse.json({ total: hasil.length, data: hasil }, { status: 200 });
}

// POST /api/film
export async function POST(request) {
  try {
    const body = await request.json();
    const judul = (body.judul || '').trim();
    const genre = (body.genre || 'Drama').trim();
    const tahun = Number(body.tahun);

    if (!judul || !tahun || tahun < 1900 || tahun > 2030) {
      return NextResponse.json(
        { pesan: 'Judul film dan tahun rilis (1900–2030) wajib diisi.' },
        { status: 400 }
      );
    }

    const daftarFilm = getSemuaFilm();
    const idBaru = daftarFilm.length > 0
      ? Math.max(...daftarFilm.map((f) => f.id)) + 1
      : 1;

    const filmBaru = { id: idBaru, judul, genre, tahun, sudahDitonton: false };
    daftarFilm.push(filmBaru);

    return NextResponse.json(
      { pesan: 'Film berhasil ditambahkan.', data: filmBaru },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }
}
