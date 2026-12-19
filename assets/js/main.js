/* ==================================================
   01. TAHUN OTOMATIS PADA COPYRIGHT
================================================== */
document.getElementById('year').textContent = new Date().getFullYear();

/* ==================================================
   02. KONFIGURASI WHATSAPP PENDAFTARAN
   Ganti nomor dengan format 62 tanpa tanda +.
================================================== */
const whatsappNumber = '6289619806512';
const message = encodeURIComponent('Assalamu’alaikum, saya ingin bertanya tentang program dan pendaftaran TaBel Ummi Alfabet Semesta.');
const wa = document.getElementById('waEnroll');
if (wa) wa.href = `https://wa.me/${whatsappNumber}?text=${message}`;

/* ==================================================
   03. FALLBACK GAMBAR
   Jika gambar lokal gagal dimuat, gunakan gambar cadangan.
================================================== */
document.querySelectorAll('img[data-fallback]').forEach(img => {
  img.addEventListener('error', () => {
    if (img.dataset.fallback && img.src !== img.dataset.fallback) img.src = img.dataset.fallback;
  }, { once: true });
});
