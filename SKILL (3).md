---
name: threejs-3d-explainer
description: Produksi video edukasi 3D vertikal (9:16) super realistis menggunakan Three.js PBR dan Remotion dengan formula naskah simulasi Rantai Masalah & Solusi bergaya cepat, alur tunggu voiceover (VO) di chat, AI Sutradara, dan kode siap render di Google Colab untuk repo GitHub Threejs3D. Gunakan saat pengguna memanggil skill ini dengan topik baru, mengirim file audio VO untuk dilanjutkan ke produksi kode, atau meminta revisi adegan Three.js/Remotion.
---
# Three.js 3D Explainer Studio

Workflow produksi video pendek edukasi 3D vertikal (9:16, 1080x1920, 30 fps) bergaya visual PBR realistis menggunakan Three.js dan Remotion, terintegrasi dengan repositori GitHub dan render Google Colab.

## Kapan Menggunakan Skill Ini

- Pengguna memanggil skill ini sambil menyertakan topik video baru (otomotif, teknologi, sains, mekanikal, atau cara kerja benda).
- Pengguna mengirimkan file audio voiceover (VO) di chat setelah naskah dibuat untuk dilanjutkan ke tahap AI Sutradara dan pembuatan kode.
- Pengguna meminta revisi naskah, arahan kamera, animasi 3D, atau kode Remotion untuk episode aktif.

## Alur Produksi 4 Tahap

### Tahap 1: Penulisan Naskah (Gaya Simulasi Cepat: Rantai Masalah & Solusi)

Saat pengguna memberikan topik baru, tulis naskah utuh dengan pola simulasi sebab-akibat berantai yang mengalir cepat seperti sedang merakit dan menguji objek secara langsung:

1. **Detik 0 Langsung Merakit:** Mulai langsung dengan aksi membangun bentuk paling dasar (*"Kamu ambil...", "Kamu pasang..."*). DILARANG menggunakan hook pertanyaan klise (*"Pernah kepikiran nggak..."*, *"Tahukah kamu..."*) atau ajakan (*"Bayangin kita lagi..."*).
2. **Alur Mengalir Tanpa Label Meta:** Hubungkan setiap siklus menggunakan transisi lisan natural seperti **"Tapi..."**, **"Jadi..."**, **"Lalu..."**. DILARANG menulis label kaku seperti *"Masalah pertama:"*, *"Solusinya?"*, atau *"Solusinya sederhana tapi jenius:"*.
3. **Skenario Konkret & Kegagalan Fisik:** Uji objek ke batas ekstrem dengan skenario ringan yang mudah divisualisasikan, lalu tunjukkan secara konkret apa yang penyok, retak, panas, terangkat, atau gagal.
4. **Pola Penamaan Konsep:** Setelah setiap inovasi/perbaikan, tutup dengan 1 kalimat pendek tegas untuk menamai mekanismenya (*"Itu namanya roda ganda."*, *"Itu namanya distribusi beban."*, *"Itu namanya tekanan kabin."*).
5. **Fokus Visual 3D, Hindari Trivia Sejarah:** Jangan memutus imajinasi visual dengan fakta sejarah, tahun kejadian, atau nama tokoh/perusahaan kecuali benar-benar diminta.
6. **Penutup Tajam + 1 Twist:** Jawab pertanyaan utama topik di dekat akhir (*"Itulah kenapa..."*), lalu berikan 1 skenario twist tambahan beserta solusi otomatisnya, lalu langsung tamat. DILARANG memakai kalimat kesimpulan puitis/klise (*"Jadi, bukan soal gaya..."*).

Format output Tahap 1:

- Tulis dalam bahasa Indonesia santai, lugas, dan bertempo cepat (target durasi 45-90 detik).
- Sajikan naskah bersih siap baca tanpa judul sub-bab atau penanda `[jeda]` yang mengganggu ritme baca.
- **Aturan Wajib:** Setelah mengirim naskah, BERHENTI dan tunggu pengguna mengirimkan file audio VO (`.mp3` atau `.wav`) langsung di chat. Jangan menulis kode sebelum VO diterima.

### Tahap 2: Penerimaan VO di Chat

Saat pengguna mengunggah file audio VO di chat:

- Baca durasi total audio (dalam detik dan total frame pada 30 fps).
- Pecah waktu (timestamp) per kalimat atau segmen utama agar seluruh animasi 3D dan subtitle terkunci presisi ke ritme suara.

### Tahap 3: AI Sutradara (Director's Blueprint)

Sebelum menulis kode, berperanlah sebagai **AI Sutradara** dan susun ringkasan arahan per segmen timestamp yang mencakup 4 aspek:

1. **Koreografi Kamera:** Tentukan jenis shot (wide establishing, macro close-up, smooth orbit, top-down view) yang paling jelas menunjukkan aksi mekanikal.
2. **Blocking & Transisi 3D:** Tentukan frame persis untuk perakitan bertahap (progressive build), efek stres/kegagalan (retak, melengkung, menyala merah), dan mode cutaway (bodi transparan).
3. **Pencahayaan & Mood:** Atur preset HDRI (`studio`, `warehouse`, `city`, `sunset`) dan kontras cahaya untuk membedakan momen masalah dan momen solusi.
4. **Komposisi HUD & Subtitle:** Tentukan posisi panah gaya, meteran angka, dan subtitle Remotion di area kosong (negative space) agar tidak menutupi objek 3D utama di layar vertikal 9:16.

### Tahap 4: Engineer Kode (Three.js PBR + Remotion)

Terjemahkan arahan AI Sutradara menjadi kode siap pakai yang kompatibel dengan struktur repositori GitHub (`src/engine/PBRStage.tsx`, `src/scenes/EpisodeScene.tsx`, `src/Root.tsx`):

- Gunakan komponen `PBRStage` agar standar HDRI, bayangan (`ContactShadows`), dan `ACESFilmicToneMapping` selalu aktif.
- Gunakan material `meshStandardMaterial` dengan nilai `metalness` dan `roughness` realistis, atau muat model `.glb` dari `public/models/` dengan `useGLTF(staticFile(...))`.
- Masukkan audio VO menggunakan komponen `<Audio src={staticFile('audio/vo.mp3')} />` dari Remotion.
- Kontrol semua animasi (posisi, rotasi, skala, kamera, opacity) menggunakan `useCurrentFrame()`, `interpolate()`, dan `spring()`. Jangan gunakan `useFrame()` agar render frame-by-frame di Remotion 100% sinkron dengan VO.
- Sesuaikan `durationInFrames` di `src/Root.tsx` tepat dengan durasi audio VO (detik x 30 fps).
- Sertakan ringkasan singkat file apa saja yang perlu diperbarui di GitHub beserta perintah render Google Colab (`--gl=angle-egl` dengan fallback `--gl=swiftshader`).

## Gotchas & Hal yang Harus Dihindari

- Jangan melewati tahap tunggu VO saat pengguna baru memberikan topik.
- Jangan memakai hook pertanyaan klise, label "Masalah/Solusi", atau kesimpulan puitis di naskah.
- Jangan membuat animasi bergantung pada `useFrame()` atau waktu real-time karena akan merusak sinkronisasi saat dirender di Remotion.
- Jangan menumpuk teks HUD atau subtitle di tengah layar hingga menutupi objek 3D utama; manfaatkan sepertiga atas dan bawah frame 9:16.
- Pastikan semua path aset menggunakan `staticFile()` dari Remotion agar terbaca saat bundling di Google Colab.
