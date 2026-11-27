// TOMBOL MODE GELAP (Yang Lama, Jangan Dihapus)
const tombolGelap = document.getElementById('tombol-gelap');
if (tombolGelap) {
    tombolGelap.addEventListener('click', function() {
        document.body.classList.toggle('dark');
        if (document.body.classList.contains('dark')) {
            tombolGelap.textContent = '☀️ Mode Terang';
        } else {
            tombolGelap.textContent = '🌙 Mode Gelap';
        }
    });
}

// ANIMASI SCROLL (Yang Baru)
const semuaSection = document.querySelectorAll('section');

semuaSection.forEach(function(sec) {
    sec.classList.add('reveal');
});

const pengamat = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('muncul');
        }
    });
}, { threshold: 0.15 });

semuaSection.forEach(function(sec) {
    pengamat.observe(sec);
});