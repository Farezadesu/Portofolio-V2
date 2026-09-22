# Portfolio Modern - React, Tailwind CSS & Framer Motion

Portofolio personal yang terinspirasi dari antarmuka modern [https://ryhar.my.id/](https://ryhar.my.id/). Dibangun menggunakan React 19, TypeScript, Tailwind CSS, dan animasi halus Framer Motion dengan runtime Node.js, **tanpa AI chatbot**.

---

## ✨ Fitur Utama

- 🎨 **Modern Dark Aesthetic**: Skema warna gelap dengan aksen neon cyan/sky, kartu kaca (*glassmorphism*), dan border yang menyala saat dihover.
- ⚡ **Animasi Framer Motion**: Scroll entrance, stagger effects, floating badges, hover scale, dan ticker teks berjalan (*infinite marquee*).
- 📱 **100% Responsif**: Tampilan sempurna untuk perangkat mobile, tablet, dan desktop, dilengkapi mobile drawer navigation.
- 📂 **Terpusat & Mudah Dikustomisasi**: Semua informasi profil, bio, riwayat karir, daftar keahlian, proyek, dan media sosial dapat diubah langsung di satu file: `src/data/portfolioData.ts`.
- 🚫 **Tanpa Chatbot**: Bersih dan fokus pada profil profesional serta proyek nyata tanpa gangguan chatbot.

---

## 📁 Struktur Komponen

```
portfolio-app/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx         # Navigasi sticky blur dengan indikator section aktif
│   │   ├── Hero.tsx           # Salam pembuka, status ketersediaan, CTA CV, avatar neon, & marquee
│   │   ├── About.tsx          # Bento Grid: Who Am I, My Approach, Personal Details, & Metrik
│   │   ├── Experience.tsx     # Timeline riwayat karir & organisasi dengan indikator bercahaya
│   │   ├── Skills.tsx         # Grid kategori keahlian (Frontend, Backend, Database, Tools) dengan tab filter
│   │   ├── Projects.tsx       # Showcase proyek dengan thumbnail mockup, tech tags, & tombol tautan
│   │   ├── Contact.tsx        # Kartu kontak langsung (WhatsApp, Email, LinkedIn) & formulir pesan
│   │   ├── Footer.tsx         # Copyright, atribusi teknologi, dan tombol kembali ke atas
│   │   └── SocialIcons.tsx    # Ikon SVG presisi tinggi untuk GitHub, LinkedIn, dan Instagram
│   ├── data/
│   │   └── portfolioData.ts   # 👈 EDIT PROFIL, PROYEK, & KONTAK ANDA DI SINI
│   ├── App.tsx                # Penyusun utama komponen
│   ├── index.css              # Konfigurasi Tailwind & utility neon/glass
│   └── main.tsx               # Entry point React
├── tailwind.config.js         # Tema warna dan animasi kustom
└── package.json
```

---

## 🚀 Cara Menjalankan

Buka terminal di folder project ini (`portfolio-app`) lalu jalankan:

### 1. Menjalankan Mode Development
```bash
npm run dev
```
Buka URL lokal yang muncul di terminal (biasanya `http://localhost:5173/`).

### 2. Build untuk Produksi
```bash
npm run build
```
Hasil build akan berada di direktori `dist/` dan siap dideploy ke Vercel, Netlify, atau GitHub Pages.

### 3. Preview Hasil Build Produksi
```bash
npm run preview
```

---

## 📝 Cara Mengubah Data Diri & Portofolio

Cukup buka file:
👉 `src/data/portfolioData.ts`

Di dalamnya Anda dapat mengubah:
- **Nama & Alias**: Ubah `name`, `alias`, `role`, `greeting`, dan `tagline`.
- **Bio & Filosofi**: Ubah `whoAmI` dan `approach`.
- **Detail Pribadi**: Ubah `location`, `education`, `gpa`, `email`, dan `phone`.
- **Sosial Media**: Ganti URL GitHub, LinkedIn, Instagram, dan nomor WhatsApp Anda (`https://wa.me/...`).
- **Pengalaman**: Tambah atau edit item di array `experiences`.
- **Skills**: Tambah keahlian baru di kategori Frontend, Backend, Database, atau Tools.
- **Proyek**: Tambah portofolio proyek Anda di array `projects`.
