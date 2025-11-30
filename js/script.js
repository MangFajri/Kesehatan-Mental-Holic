
// js/script.js

// 1. LOGIC PERNAPASAN (UPDATED)
let isBreathing = false;
let breatheInterval;

// Ambil elemen-elemen
const circle = document.getElementById('breathe-circle');
const text = document.getElementById('breathe-text');
const sub = document.getElementById('breathe-sub');
const playIcon = document.getElementById('play-icon'); // Elemen baru

function startBreathing() {
    if (isBreathing) {
        // --- STOP LOGIC ---
        clearInterval(breatheInterval);
        isBreathing = false;
        
        // Reset Teks
        text.innerText = "Mulai";
        sub.innerText = "Tap lingkaran ini";
        
        // Reset Visual Lingkaran
        circle.style.transform = "scale(1)";
        circle.style.opacity = "0.2";
        
        // Munculkan Ikon Play Kembali
        playIcon.classList.remove('hidden');
        playIcon.classList.add('flex');
        
        return;
    }

    // --- START LOGIC ---
    isBreathing = true;
    
    // Sembunyikan Ikon Play
    playIcon.classList.remove('flex');
    playIcon.classList.add('hidden');

    // Mulai Siklus Pertama
    text.innerText = "Tarik Napas...";
    sub.innerText = "Tahan sebentar...";
    circle.style.transform = "scale(1.5)"; // Membesar
    circle.style.opacity = "0.5";

    let phase = 'inhale'; 

    // Loop Animasi
    breatheInterval = setInterval(() => {
        if (phase === 'inhale') {
            text.innerText = "Hembuskan...";
            sub.innerText = "Lepaskan beban...";
            circle.style.transform = "scale(1)"; // Mengecil
            phase = 'exhale';
        } else {
            text.innerText = "Tarik Napas...";
            sub.innerText = "Isi energi positif...";
            circle.style.transform = "scale(1.5)"; // Membesar
            phase = 'inhale';
        }
    }, 4000); // 4 detik per siklus
}

// 2. LOGIC NAVBAR SCROLL (Ubah warna saat scroll)
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    // Pastikan elemen ada sebelum diakses untuk menghindari error
    if (nav) {
        if (window.scrollY > 50) {
            nav.classList.add('bg-white/80', 'backdrop-blur-md');
            nav.classList.remove('py-4');
            nav.classList.add('py-2');
        } else {
            nav.classList.remove('bg-white/80', 'backdrop-blur-md');
            nav.classList.remove('py-2');
            nav.classList.add('py-4');
        }
    }
});

// 3. LOGIC WHATSAPP FORM
function kirimPesan(e) {
    e.preventDefault();
    const nama = document.getElementById('nama').value;
    const layanan = document.getElementById('layanan-opt').value;
    const pesan = document.getElementById('pesan').value;
    
    const teksWA = `Halo Serenity, nama saya ${nama}. Saya tertarik dengan layanan ${layanan}. Keluhan: ${pesan}`;
    window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(teksWA)}`, '_blank');
}

function pilihPaket(paket) {
    const layananSelect = document.getElementById('layanan-opt');
    const kontakSection = document.getElementById('kontak');
    
    if(layananSelect && kontakSection) {
        layananSelect.value = paket;
        kontakSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// 4. MOBILE MENU
function toggleMenu() {
    const menu = document.getElementById('mobile-menu');
    if (menu) {
        menu.classList.toggle('hidden');
        menu.classList.toggle('flex');
    }
}