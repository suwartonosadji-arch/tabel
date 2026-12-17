document.getElementById('year').textContent = new Date().getFullYear();
// Ganti nomor ini dengan nomor WhatsApp TaBel, format 62 tanpa tanda +.
const whatsappNumber = '6281234567890';
const message = encodeURIComponent('Assalamu’alaikum, saya ingin bertanya tentang program dan pendaftaran TaBel Ummi Alfabet Semesta.');
const wa = document.getElementById('waEnroll');
if (wa) wa.href = `https://wa.me/${whatsappNumber}?text=${message}`;
document.querySelectorAll('img[data-fallback]').forEach(img => {
  img.addEventListener('error', () => {
    if (img.dataset.fallback && img.src !== img.dataset.fallback) img.src = img.dataset.fallback;
  }, { once: true });
});
