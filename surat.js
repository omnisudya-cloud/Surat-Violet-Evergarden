const root = document.documentElement;
const permata = document.getElementById('permata');
const kutipan = document.getElementById('kutipan');

// 1. Gulir: latar membesar dan menggelap, permata makin terang
function perbarui() {
  const maks = Math.max(1, root.scrollHeight - innerHeight);
  const p = Math.min(1, scrollY / maks);
  root.style.setProperty('--p', p.toFixed(3));
  permata.style.setProperty('--glow', (0.2 + p * 0.8).toFixed(3));
}
addEventListener('scroll', perbarui, { passive: true });
perbarui();

// 2. Kelopak emas saat surat muncul
function buatKelopak() {
  for (let i = 0; i < 10; i++) {
    const k = document.createElement('i');
    k.className = 'kelopak';
    k.style.left = `${Math.random() * innerWidth}px`;
    k.style.top = `${innerHeight - 20}px`;
    k.style.setProperty('--x', `${(Math.random() - 0.5) * 160}px`);
    k.style.animationDelay = `${i * 0.08}s`;
    document.body.append(k);
    setTimeout(() => k.remove(), 3500);
  }
}

// 3. Surat muncul saat masuk layar (sekali saja)
const pengamat = new IntersectionObserver((daftar) => {
  daftar.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    target.classList.add('tampil');
    pengamat.unobserve(target);
    buatKelopak();
  });
}, { threshold: 0.2 });

document.querySelectorAll('.surat').forEach((s) => pengamat.observe(s));

// 4. Pop-up kutipan (tombol Tutup dan Esc sudah otomatis)
permata.addEventListener('click', () => kutipan.showModal());
kutipan.addEventListener('click', (e) => {
  if (e.target === kutipan) kutipan.close(); // klik area gelap
});

document.addEventListener('touchstart', () => {}, { passive: true });