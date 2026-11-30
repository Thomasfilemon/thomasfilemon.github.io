export const locales = ['en', 'id'] as const;
export type Locale = typeof locales[number];
export const sections = ['projects', 'about', 'resume', 'contact'] as const;
export type Section = typeof sections[number];
export function localizedPath(locale: Locale, path = '/') {
  return (locale === 'id' ? '/id' : '') + path;
}
export const labels = {
  en: { projects: 'Projects', about: 'About', resume: 'Resume', contact: 'Contact', skip: 'Skip to content', theme: 'Color theme', system: 'System', light: 'Light', dark: 'Dark', home: 'Home', pending: 'Content is being prepared for review.', intro: 'Building software. Exploring data. Solving problems.', explore: 'Explore projects', back: 'Back to home', notFound: 'Page not found' },
  id: { projects: 'Proyek', about: 'Tentang', resume: 'Resume', contact: 'Kontak', skip: 'Lewati ke konten', theme: 'Tema warna', system: 'Sistem', light: 'Terang', dark: 'Gelap', home: 'Beranda', pending: 'Konten sedang disiapkan untuk ditinjau.', intro: 'Membangun software. Mengeksplorasi data. Memecahkan masalah.', explore: 'Lihat proyek', back: 'Kembali ke beranda', notFound: 'Halaman tidak ditemukan' },
} as const;
