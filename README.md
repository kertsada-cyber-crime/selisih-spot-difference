# SELISIH — Cari Perbedaannya

[![Bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![Rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/kertsada-cyber-crime/selisih-spot-difference/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![Reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/kertsada-cyber-crime/selisih-spot-difference/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)

**SELISIH** adalah game cari perbedaan orisinal: dua gambar hampir sama
berdampingan, temukan semua selisihnya sebelum waktu habis. Semua adegan
digambar prosedural oleh kode sendiri (SVG, tanpa gambar eksternal),
sehingga setiap perbedaan deterministik dan konsisten.

- **105 adegan unik** — 15 dunia berbeda × 7 adegan (Taman Pagi, Pantai
  Senja, Dapur Hangat, Hutan Hujan, Kota Malam, Luar Angkasa, Bawah Laut,
  Kebun Binatang, Peternakan, Pegunungan Salju, Pasar Pagi, Perpustakaan,
  Stasiun Kereta, Taman Bermain, Festival Lampion)
- **1041 perbedaan** dalam **12 jenis**: hilang, tambah, warna, ukuran,
  pindah, rotasi, cermin, bentuk, jumlah, pola, bayangan, ekspresi
- **8 mode**: Normal, Lentera, Kilat, Cermin, Hati, Malam, Timed Rush, Zoom
- **105 kartu pos visual** — selesaikan adegan untuk membuka kartu posnya
- **Maskot Si Lensa**, burung hantu detektif berkaca pembesar
- Skor +250 per temuan dengan streak multiplier sampai ×3, hint terbatas,
  salah klik −10 detik (atau −1 hati di Mode Hati)
- Keyboard + mouse: panah menggerakkan bidikan, Enter/Space klik, H hint,
  G kartu pos, Esc kembali

## Main

```sh
node serve.ts
# buka http://localhost:8080
```

Game statis offline: `game/index.html` dibuka di desktop Chrome dan
bermain tanpa satu pun network request.

## Entri make.fun

Entry program `main.ts` (Node 22, standard library only) menyalin
`game/` dan `screenshots/` ke `/output` dan menulis `dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Dibangun untuk kompetisi
[Make the best spot the difference game](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
di make.fun.

## Lisensi

MIT — lihat [LICENSE](LICENSE).
