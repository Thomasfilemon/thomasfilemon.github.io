---
title: CourtHost
slug: courthost
language: id
description: Aplikasi manajemen sesi tenis mobile-first untuk daftar pemain, pertandingan seimbang, pencatatan skor, dan berbagi sesi publik.
status: in-development
featured: true
published: true
technologies: [React, TypeScript, Supabase, PostgreSQL, Vitest]
repository: https://github.com/Thomasfilemon/CourtHost
architecture: [Antarmuka React / TypeScript, Supabase Auth & RPC, PostgreSQL / data sesi]
---
## Gambaran dan masalah

Sesi tenis informal dapat melibatkan penjadwalan, pencatatan skor, dan perhitungan leaderboard secara manual. CourtHost dirancang untuk membantu host mengoordinasikan satu lapangan dan membagikan perkembangan sesi kepada pemain.

## Peran dan tujuan

Saya mengembangkan proyek pribadi ini sebagai aplikasi mobile-first. Tujuannya menyederhanakan manajemen sesi dengan menjaga konsistensi aturan pertandingan, hasil tersimpan, dan batas akses. MVP dibatasi pada satu lokasi dan satu lapangan, bukan platform reservasi umum.

## Fitur dan arsitektur

Antarmuka React/TypeScript mencakup manajemen pemain, sesi, penjadwalan pertandingan, pencatatan skor, riwayat, dan tampilan publik read-only. Supabase Auth mengidentifikasi host; PostgreSQL menyimpan data pemain dan sesi dengan operasi RPC transaksional untuk perubahan oleh host. Tampilan publik dirancang hanya membuka sesi yang dibagikan, sementara pembaruan realtime mendukung perkembangan sesi.

## Keputusan engineering

- Constraint basis data dan peserta pertandingan yang ternormalisasi menjaga invariant penting di luar validasi sisi klien.
- Snapshot pemain per sesi mempertahankan nama dan rating historis setelah perubahan daftar pemain.
- Matchmaking acak dan berdasarkan keseimbangan skill merupakan bagian desain MVP terdokumentasi.
- Frontend menghindari retry otomatis untuk operasi tulis agar timeout tidak menggandakan sesi secara diam-diam.
- Layout sheet yang ramah perangkat mobile menjaga header dan tombol aksi dapat diakses saat formulir digulir.

## Pengujian dan validasi

[Laporan verifikasi repository](https://github.com/Thomasfilemon/CourtHost/blob/main/VERIFICATION.md) mendokumentasikan keberhasilan pemeriksaan TypeScript, lint, Vitest, smoke bilingual, dan build produksi, serta pengujian layout Chrome responsif dengan fixture. Pemeriksaan tersebut tercatat pada proyek dan tidak dijalankan ulang untuk portfolio ini. Pengujian menggunakan mock basis data hosted, sementara validasi end-to-end hosted masih belum selesai.

Referensi: [Spesifikasi produk](https://github.com/Thomasfilemon/CourtHost/blob/main/docs/COURTHOST_PRODUCT_SPEC.md) · [Model basis data](https://github.com/Thomasfilemon/CourtHost/blob/main/docs/COURTHOST_DATABASE_MODEL.md).

## Keterbatasan dan langkah berikutnya

CourtHost masih dalam pengembangan. Validasi end-to-end hosted, QA visual tambahan, dan optimasi bundle belum selesai. Belum ada demo publik atau tangkapan layar autentik yang terverifikasi untuk studi kasus ini; keduanya tidak direkayasa.
