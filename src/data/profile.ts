import type { Locale } from '../i18n/routes';
export const links = {
  github: 'https://github.com/Thomasfilemon',
  linkedin: 'https://www.linkedin.com/in/thomas-filemon22',
  email: 'mailto:thomasfilemon22@gmail.com',
} as const;
export const profile = {
  en: {
    role: 'Software Developer',
    location: 'South Jakarta, Indonesia',
    intro: "I'm a software developer and computer science graduate with experience in banking IT operations and freelance software development. I build web applications, explore data, and care about reliable solutions to practical problems.",
    about: 'My work connects software development, data, and the operational realities of keeping systems running. I enjoy understanding a problem before choosing the tools to solve it, and learning through projects that turn ideas into working software.',
    philosophy: 'I value correctness, security, maintainability, and simplicity. I prefer clear technical decisions, explicit limitations, and validation over unnecessary complexity.',
    interests: 'Backend systems, web and mobile applications, data analytics, machine learning, and workflow automation.',
    goals: 'I want to grow as a versatile developer who can contribute to dependable software and data-driven products.',
    headings: { selected:'Selected work', skills:'Technical competencies', experience:'Experience', education:'Education', credentials:'Certifications & learning', about:'About me', philosophy:'Engineering philosophy', interests:'Technical interests', goals:'Professional goals', contact:'Get in touch', resume:'Resume', project:'Explore projects', viewResume:'View resume', work:'Explore selected work', contactIntro:'For professional opportunities, technical conversations, or potential collaborations, reach out through these channels.', resumeIntro:'A concise overview of my professional background, selected experience, education, and technical skills.', pdfPending:'A downloadable PDF is being prepared for approval.', more:'Learn more about me', projectsIntro:'Selected work across software engineering and data. Technical case studies are being prepared.', cert:'Certificate', achievement:'Learning achievement', expired:'Expired', freelance:'Freelance project' },
    experience: [
      {role:'Data Center Staff', organization:'Bank Mega Syariah', period:'Oct 2025 – Present', details:['Support banking data center operations and scheduled EOD, EOM, and EOY processes.','Monitor systems with SolarWinds, support incident handling and UiPath monitoring automation.','Perform SQL queries, data validation, operational reporting, and Excel dashboard maintenance.','Maintain operational documentation and work instructions.']},
      {role:'Freelance Software Developer',organization:'Independent / collaborative projects',period:'Feb 2025 – Present',details:['Gather requirements and translate client needs into software workflows and database designs.','Develop web and mobile applications, backend business logic, and API integrations.','Collaborated on a freight management system supporting purchase orders, delivery operations, and payment tracking using Node.js, Express, and PostgreSQL.']}
    ],
    education:{degree:'Bachelor of Computer Science (Informatics)',institution:'Universitas Bandar Lampung',period:'2020–2024',gpa:'GPA 3.77 / 4.00',thesis:'Company clustering based on financial ratios using the K-Medoids algorithm (2024).'},
    skills:[
      {title:'Software & web development',items:['JavaScript','TypeScript','Python','PHP','React','HTML / CSS','Tailwind CSS','React Native / Expo']},
      {title:'Backend & databases',items:['Node.js','Express','Django','FastAPI','REST APIs','PostgreSQL','MySQL','SQLite','MongoDB']},
      {title:'Data & analytics',items:['SQL','Pandas','NumPy','Excel','Scikit-learn','Plotly','Matplotlib','Streamlit']},
      {title:'Engineering & operations',items:['Git','Testing','CI/CD','SolarWinds','UiPath','Cloud fundamentals','Spec-driven development','AI-assisted workflows / Zapier']},
    ],
    projects:[
      {title:'Thomas IDX Lab',type:'Deployed portfolio fork',description:'An upstream-based Indonesian stock market analytics platform with a Rust REST API and interactive financial charts.',stack:['Rust','Axum','JavaScript'],url:'https://thomasfilemon.github.io/idx/',action:'Open live application'},
      {title:'CourtHost',type:'In development',description:'A mobile-first tennis session management application for player management, matchmaking, score tracking, and session sharing.',stack:['React','TypeScript','Supabase'],url:'https://github.com/Thomasfilemon/CourtHost',action:'View repository'}
    ],
  },
  id: {
    role:'Software Developer',
    location:'Jakarta Selatan, Indonesia',
    intro:'Saya seorang software developer dan lulusan informatika dengan pengalaman operasional TI perbankan serta pengembangan perangkat lunak freelance. Saya membangun aplikasi web, mengeksplorasi data, dan mengutamakan solusi yang andal untuk permasalahan nyata.',
    about:'Pekerjaan saya menghubungkan pengembangan perangkat lunak, data, dan kebutuhan operasional untuk menjaga sistem tetap berjalan. Saya senang memahami masalah sebelum memilih teknologi yang tepat, serta belajar melalui proyek yang mengubah ide menjadi perangkat lunak yang berfungsi.',
    philosophy:'Saya mengutamakan ketepatan, keamanan, kemudahan pemeliharaan, dan kesederhanaan. Saya memilih keputusan teknis yang jelas, keterbatasan yang transparan, serta validasi daripada kompleksitas yang tidak diperlukan.',
    interests:'Sistem backend, aplikasi web dan mobile, analisis data, machine learning, serta otomatisasi alur kerja.',
    goals:'Saya ingin berkembang sebagai developer yang serbaguna dan berkontribusi pada perangkat lunak yang andal serta produk berbasis data.',
    headings:{selected:'Proyek pilihan',skills:'Kompetensi teknis',experience:'Pengalaman',education:'Pendidikan',credentials:'Sertifikasi & pembelajaran',about:'Tentang saya',philosophy:'Filosofi engineering',interests:'Minat teknis',goals:'Tujuan profesional',contact:'Mari terhubung',resume:'Resume',project:'Lihat proyek',viewResume:'Lihat resume',work:'Jelajahi proyek pilihan',contactIntro:'Untuk peluang profesional, diskusi teknis, atau kolaborasi, hubungi saya melalui kanal berikut.',resumeIntro:'Ringkasan latar belakang profesional, pengalaman, pendidikan, dan kompetensi teknis saya.',pdfPending:'PDF yang dapat diunduh sedang disiapkan untuk persetujuan.',more:'Kenali saya lebih lanjut',projectsIntro:'Proyek pilihan dalam pengembangan perangkat lunak dan data. Studi kasus teknis sedang disiapkan.',cert:'Sertifikat',achievement:'Pencapaian pembelajaran',expired:'Kedaluwarsa',freelance:'Proyek freelance'},
    experience:[
      {role:'Data Center Staff',organization:'Bank Mega Syariah',period:'Okt 2025 – Sekarang',details:['Mendukung operasional data center perbankan serta proses EOD, EOM, dan EOY terjadwal.','Memantau sistem dengan SolarWinds, mendukung penanganan insiden dan otomatisasi pemantauan melalui UiPath.','Menjalankan kueri SQL, validasi data, pelaporan operasional, dan pemeliharaan dashboard Excel.','Memelihara dokumentasi operasional dan instruksi kerja.']},
      {role:'Freelance Software Developer',organization:'Proyek mandiri / kolaboratif',period:'Feb 2025 – Sekarang',details:['Menggali kebutuhan dan menerjemahkan kebutuhan klien menjadi alur kerja perangkat lunak serta rancangan basis data.','Mengembangkan aplikasi web dan mobile, logika bisnis backend, serta integrasi API.','Berkolaborasi dalam sistem manajemen angkutan untuk mendukung purchase order, operasional pengiriman, dan pencatatan pembayaran menggunakan Node.js, Express, dan PostgreSQL.']}
    ],
    education:{degree:'Sarjana Komputer (Informatika)',institution:'Universitas Bandar Lampung',period:'2020–2024',gpa:'IPK 3,77 / 4,00',thesis:'Pengelompokan perusahaan berdasarkan rasio keuangan menggunakan algoritma K-Medoids (2024).'},
    skills:[
      {title:'Pengembangan software & web',items:['JavaScript','TypeScript','Python','PHP','React','HTML / CSS','Tailwind CSS','React Native / Expo']},
      {title:'Backend & basis data',items:['Node.js','Express','Django','FastAPI','REST APIs','PostgreSQL','MySQL','SQLite','MongoDB']},
      {title:'Data & analitik',items:['SQL','Pandas','NumPy','Excel','Scikit-learn','Plotly','Matplotlib','Streamlit']},
      {title:'Engineering & operasional',items:['Git','Testing','CI/CD','SolarWinds','UiPath','Dasar cloud','Spec-driven development','Alur kerja berbantuan AI / Zapier']},
    ],
    projects:[
      {title:'Thomas IDX Lab',type:'Fork portfolio ter-deploy',description:'Platform analitik pasar saham Indonesia berbasis proyek upstream dengan REST API Rust dan grafik finansial interaktif.',stack:['Rust','Axum','JavaScript'],url:'https://thomasfilemon.github.io/idx/',action:'Buka aplikasi'},
      {title:'CourtHost',type:'Dalam pengembangan',description:'Aplikasi manajemen sesi tenis mobile-first untuk mengelola pemain, penyusunan pertandingan, pencatatan skor, dan berbagi sesi.',stack:['React','TypeScript','Supabase'],url:'https://github.com/Thomasfilemon/CourtHost',action:'Lihat repository'}
    ],
  },
} satisfies Record<Locale, unknown>;
export const credentials = [
  { title:'AI for Work & Career Readiness with Google AI Products', issuer:'Hacktiv8 Indonesia · Maju Bareng AI', date:'2026', type:'cert' },
  { title:'Spec-Driven Development dengan Kiro',issuer:'Dicoding Indonesia',date:'2026–2029',type:'cert' },
  { title:'Junior Web Developer',issuer:'BNSP / LSP BPPTIK',date:'2023–2026',type:'expired' },
  { title:'Introduction to Cloud Infrastructure: Describe cloud concepts',issuer:'Microsoft Learn',date:'2026',type:'achievement' },
  { title:'Introduction to Cloud Infrastructure: Describe Azure management and governance',issuer:'Microsoft Learn',date:'2026',type:'achievement' },
] as const;
