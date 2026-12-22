// ===== Pengaturan =====
const TUJUAN = 'Surat.html';   // ganti ke nama halaman suratmu

const hero = document.querySelector('.hero');
const amplop = document.querySelector('.env');
const segel = document.getElementById('segel');
const petunjuk = document.querySelector('.hint');
const kurangiGerak = matchMedia('(prefers-reduced-motion: reduce)').matches;

const GETAR = [
  { transform: 'none' },
  { transform: 'rotate(-2deg) scale(1.03)' },
  { transform: 'rotate(2deg) scale(1.03)' },
  { transform: 'rotate(-1deg) scale(1.05)' },
  { transform: 'none' },
];

const ZOOM = [
  { transform: 'scale(1)', opacity: 1, filter: 'brightness(1)' },
  { transform: 'scale(2.4)', opacity: 0, filter: 'brightness(1.6)' },
];

// ===== Percikan emas =====
function percikan(x, y, jumlah = 16) {
  for (let i = 0; i < jumlah; i++) {
    const titik = document.createElement('i');
    titik.className = 'percik';
    titik.style.left = `${x}px`;
    titik.style.top = `${y}px`;
    document.body.append(titik);

    const sudut = Math.random() * Math.PI * 2;
    const jarak = 40 + Math.random() * 70;
    titik.animate(
      [
        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
        { transform: `translate(${Math.cos(sudut) * jarak}px, ${Math.sin(sudut) * jarak}px) scale(0)`, opacity: 0 },
      ],
      { duration: 800, easing: 'ease-out' }
    ).onfinish = () => titik.remove();
  }
}

// ===== Buka segel lalu pindah halaman =====
async function bukaSurat() {
  segel.disabled = true;
  petunjuk.style.visibility = 'hidden';

  if (!kurangiGerak) {
    const { left, top, width, height } = segel.getBoundingClientRect();
    percikan(left + width / 2, top + height / 2);

    await amplop.animate(GETAR, { duration: 450 }).finished;

    // zoom amplop sambil layar memudar gelap
    const layar = document.createElement('div');
    layar.className = 'layar-pindah';
    document.body.append(layar);
    layar.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, delay: 400, fill: 'forwards' });
    await amplop.animate(ZOOM, { duration: 1100, easing: 'ease-in', fill: 'forwards' }).finished;
  }

  location.href = TUJUAN;
}

segel.addEventListener('click', bukaSurat);