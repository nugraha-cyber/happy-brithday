function bukaKado() {
  document.getElementById('pembuka').classList.add('hidden');
  document.getElementById('isi').classList.remove('hidden');
  window.scrollTo(0, 0);
  // Confetti sederhana
  for (let i = 0; i < 30; i++) {
    let confetti = document.createElement('div');
    confetti.innerHTML = '🎉';
    confetti.style.position = 'fixed';
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.top = '-20px';
    confetti.style.fontSize = '20px';
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 2000);
  }
}

let klik = 0;
function kasihLove() {
  klik++;
  let pesan = document.getElementById('pesanLove');
  if (klik == 1) pesan.innerHTML = "Yeay! Kamu klik! ❤️";
  if (klik == 3) pesan.innerHTML = "Udah 3x, kangen ya? 🥰";
  if (klik == 5) pesan.innerHTML = "Oke oke, gue juga sayang kamu banget! ❤️❤️❤️";
  if (klik > 5) pesan.innerHTML = "Udah " + klik + "x lo klik, sayang banget sih kamu 😘";
}

// GANTI TANGGAL ULTAH DIA DI SINI
// Format: Tahun, Bulan-1, Tanggal. Contoh: 24 Desember = (2026, 11, 24)
let ultah = new Date(2026, 11, 24);
let sekarang = new Date();
let selisih = Math.ceil((ultah - sekarang) / (1000 * 60 * 60 * 24));
if (selisih > 0) {
  document.getElementById('countdown').innerHTML = "⏰ " + selisih + " hari lagi menuju hari spesial kamu!";
} else if (selisih == 0) {
  document.getElementById('countdown').innerHTML = "🎂 HARI INI ULANG TAHUN KAMU! 🎂";
} else {
  document.getElementById('countdown').innerHTML = "Udah lewat, tapi kamu tetap spesial tiap hari ❤️";
}