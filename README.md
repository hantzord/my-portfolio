# Junji Ito Portfolio Website

Website portfolio statis dengan tema Junji Ito - estetika horror manga minimalis dengan skema warna hitam putih.

## 🎨 Fitur

- **Responsive Design**: Optimal di mobile, tablet, dan desktop
- **Minimalist & Dark**: Tema hitam putih dengan kontras tinggi
- **Smooth Animations**: Transisi halus dan efek hover
- **Static Website**: Tidak memerlukan web server, bisa dibuka langsung di browser
- **Modular Structure**: Komponen HTML terpisah untuk maintainability

## 📁 Struktur Folder

```
portofolio-junji/
├── index.html                 # File utama
├── public/                    # (folder untuk deployment)
└── src/
    ├── assets/
    │   └── images/           # Tempat gambar/foto
    ├── components/
    │   └── navbar.html       # Komponen navigation bar
    ├── javascripts/
    │   └── main.js          # Script untuk animasi & interaksi
    ├── pages/
    │   ├── home.html        # Section landing/hero
    │   ├── about.html       # Section about
    │   ├── work.html        # Section portfolio/work
    │   └── contact.html     # Section contact/footer
    └── styles/
        └── main.css         # Custom CSS styles
```

## 🚀 Cara Menggunakan

### Menjalankan Website Secara Lokal

1. **Langsung di Browser**:
   - Buka file `index.html` dengan double-click
   - Atau klik kanan → Open With → Browser pilihan Anda

2. **Menggunakan Live Server** (Recommended):
   ```bash
   # Jika menggunakan Python
   python -m http.server 8000
   
   # Jika menggunakan Node.js (npx)
   npx serve
   
   # Jika menggunakan PHP
   php -S localhost:8000
   ```
   Kemudian buka `http://localhost:8000` di browser

## 🖼️ Mengganti Aset/Gambar

Website ini menggunakan placeholder untuk gambar. Berikut cara mengganti dengan gambar Anda sendiri:

### Gambar yang Diperlukan:

1. **`src/assets/images/eyes.png`** - Gambar mata untuk hero section (ukuran: 512x256px)
2. **`src/assets/images/profile.png`** - Foto profil untuk about section (ukuran: 800x800px)
3. **`src/assets/images/project1.png` hingga `project6.png`** - Screenshot/preview project (ukuran: 800x800px)

### Cara Mengganti:

1. Siapkan gambar Anda dengan ukuran yang sesuai
2. Letakkan di folder `src/assets/images/`
3. Pastikan nama file sesuai dengan yang tertera di HTML, atau
4. Edit path gambar di file HTML sesuai nama file Anda

## ✏️ Customization

### Mengganti Nama & Informasi:

1. **Nama Portfolio**: Edit di `src/pages/home.html` - ganti "YOUR NAME"
2. **About Text**: Edit di `src/pages/about.html` - sesuaikan bio dan skills
3. **Contact Info**: Edit di `src/pages/contact.html` - ganti email, phone, social media links
4. **Project Info**: Edit di `src/pages/work.html` - ganti judul dan deskripsi project

### Mengganti Font:

Font yang digunakan (dari Google Fonts):
- **Creepster**: Untuk judul besar (horror theme)
- **Special Elite**: Untuk subtitle dan navigation
- **Inter**: Untuk body text

Untuk mengganti font, edit di `index.html` bagian Google Fonts link dan Tailwind config.

### Mengganti Warna:

Website menggunakan skema hitam-putih. Untuk custom colors, edit di `src/styles/main.css`:
```css
:root {
    --black: #000000;
    --white: #ffffff;
    --gray-dark: #1a1a1a;
    --gray-medium: #666666;
    --gray-light: #cccccc;
}
```

## 🌐 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## 📝 Teknologi yang Digunakan

- **HTML5**: Struktur semantic
- **CSS3**: Custom styling dengan efek distressed
- **Tailwind CSS**: Framework CSS via CDN
- **Vanilla JavaScript**: Interaksi dan animasi
- **Google Fonts**: Typography

## 🎭 Tema Junji Ito

Website ini terinspirasi dari karya Junji Ito dengan elemen:
- Kontras hitam-putih yang tinggi
- Typography yang bold dan menakutkan
- Efek texture dan distressed
- Animasi subtle dan eerie
- Minimalis namun impactful

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Troubleshooting

**Komponen tidak muncul?**
- Pastikan menjalankan dengan web server (tidak langsung double-click index.html)
- Fetch API memerlukan HTTP protocol untuk load components

**Gambar tidak muncul?**
- Periksa path gambar di file HTML
- Pastikan file gambar ada di folder `src/assets/images/`

**Font tidak loading?**
- Periksa koneksi internet (Google Fonts butuh internet)
- Atau download font dan gunakan lokal

## 📄 License

Free to use for personal portfolio projects.

---

**Dibuat dengan tema Junji Ito untuk portfolio yang memorable dan unik** 🌀
