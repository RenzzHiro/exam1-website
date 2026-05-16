// Fitur: Greeting Dinamis berdasarkan Waktu
const greetingElement = document.getElementById('greeting');
const hour = new Date().getHours();

if (hour < 12) {
    greetingElement.innerText = "Selamat Pagi"
} else if (hour < 18) {
    greetingElement.innerText = "Selamat Siang"
} else {
    greetingElement.innerText = "Selamat Malam"
}

// Fitur: Validasi Form Sederhana
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    alert(`Terima kasih, ${name}! Pesan kamu (simulasi) telah terkirim.`);
    contactForm.reset();
});