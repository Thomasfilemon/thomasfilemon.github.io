---
title: Thomas IDX Lab
slug: thomas-idx-lab
language: id
description: Platform analitik pasar saham Indonesia berbasis proyek upstream dengan REST API Rust independen, grafik interaktif, dan informasi kualitas data yang transparan.
status: production
featured: true
published: true
technologies: [Rust, Axum, JavaScript, Lightweight Charts, GitHub Actions]
repository: https://github.com/Thomasfilemon/idx
demo: https://thomasfilemon.github.io/idx/
cover: /projects/thomas-stock.webp
coverAlt: Grafik candlestick dan volume BBCA pada antarmuka Stock Explorer yang sebenarnya
coverWidth: 878
coverHeight: 337
coverCaption: Tangkapan layar repository · 27 November 2026
architecture: [Browser / GitHub Pages, Layanan REST Rust + Axum, Integrasi provider & cache]
---
## Gambaran dan masalah

Data saham bermanfaat jika sumber, kesegaran, dan kelengkapannya dipahami. Proyek ini memperluas toolkit data finansial yang sudah ada menjadi aplikasi web independen untuk mengeksplorasi saham Indonesia.

## Peran dan atribusi

Proyek pembelajaran dan portfolio ini adalah fork dari [fzn0x/idx](https://github.com/fzn0x/idx) berlisensi MIT. Kontribusi upstream mencakup provider, CLI, MCP, dan fondasi analitik. Fork saya memperluasnya melalui layanan REST independen, dashboard bilingual, grafik historis, penanganan kualitas data, navigasi berbasis cursor, workflow deployment, dan pengujian regresi browser. Ini bukan layanan resmi IDX maupun aplikasi yang dioperasikan upstream.

## Fitur

- Ringkasan pasar dengan indeks acuan, cakupan, pergerakan, dan aktivitas saham.
- Stock Explorer dengan pencarian emiten, watchlist, tautan ticker dan periode.
- Observasi OHLCV harian, eksplorasi riwayat mingguan, volume, dan fallback candlestick atau line.
- Indikator SMA20/50/200, EMA20, RSI14, dan MACD.
- Label sumber, kesegaran, stale, provisional, serta kondisi loading, kosong, dan error.

![Tangkapan layar Market Overview dari dokumentasi repository dengan data provider pada 27 November 2026](/projects/thomas-market.webp)

## Arsitektur

HTML statis dan modul JavaScript pada GitHub Pages mengakses layanan REST Rust/Axum independen di Render. Layanan tersebut memanfaatkan integrasi provider dan cache upstream tanpa menduplikasi pengambilan data. Respons menyertakan metadata sumber dan kesegaran. Modul TradingView Lightweight Charts yang versinya dikunci dan di-host sendiri menampilkan observasi historis.

[Dokumentasi REST](https://github.com/Thomasfilemon/idx/blob/main/docs/thomas-lab.md) menjelaskan kontrak health, quote, market, dan history. Contoh tersebut bukan jumlah keseluruhan endpoint.

## Keputusan engineering dan tantangan

- **Frontend modular dan ringan:** modul JavaScript menghindari migrasi framework tanpa kebutuhan yang terbukti.
- **Menjaga integritas data tidak lengkap:** candlestick memerlukan OHLC asli; nilai close yang valid tetap dapat menjadi grafik garis. Sesi yang hilang tidak direkayasa.
- **Pemisahan kalkulasi dan viewport:** indikator menggunakan observasi yang tersedia untuk warm-up sebelum pemotongan rentang visual. Riwayat lebih lama dimuat saat pengguna menavigasi ke belakang tanpa melepas grafik.
- **Transparansi sumber:** timestamp provider, cache, dan penanda stale membedakan data tertunda dari layanan yang tidak tersedia.

## Validasi dan hasil

Repository memiliki pemeriksaan Rust, Node, container, dan pengujian regresi browser untuk skenario loading, kosong, gagal, dan stale. Deployment GitHub Pages commit main [a55e92c](https://github.com/Thomasfilemon/idx/commit/a55e92cc016746b72714878e240fb0eb33528e57) berhasil pada 30 November 2026. CI terkait berstatus gagal secara keseluruhan dengan job macOS dibatalkan; job lain yang tercantum, termasuk browser smoke, berhasil. Ini adalah bukti tercatat, bukan pengujian baru atau jaminan uptime.

Sumber: [Catatan CI](https://github.com/Thomasfilemon/idx/actions/runs/46410333388) · [Catatan deployment](https://github.com/Thomasfilemon/idx/actions/runs/46410333309) · [README repository](https://github.com/Thomasfilemon/idx/blob/main/README.md).

## Keterbatasan dan langkah berikutnya

Observasi provider dapat tertunda, tidak lengkap, atau stale; kesinambungan indikator bergantung pada data dan cakupan kalender perdagangan yang tersedia. Backend gratis dapat memasuki kondisi sleep. Pengembangan berikutnya mencakup validasi cakupan provider dan keandalan operasional. Tidak ada klaim performa finansial, benchmark, atau jumlah pengujian.
