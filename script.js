
/* =====================================
   BAGIAN 1. PINDAH HALAMAN
===================================== */

// Fungsi untuk berpindah halaman

function goTo(pageId) {

    // Ambil semua halaman
    const allPages = document.querySelectorAll(".screen");

    // Sembunyikan semua halaman
    allPages.forEach(function(page) {

        page.classList.remove("active");

    });

    // Tampilkan halaman yang dipilih
    document.getElementById(pageId)
        .classList.add("active");

    // Kembali ke posisi paling atas
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Berikan efek hati
    createHearts(12);

}


/* =====================================
   BAGIAN 2. TOMBOL HALAMAN PEMBUKA
===================================== */

function startJourney() {

    // Pindah ke halaman surat
    goTo("letterPage");

    // Tampilkan hujan hati
    createHearts(25);

}


/* =====================================
   BAGIAN 3. ANIMASI AMPLOP
===================================== */

// Mengambil elemen amplop
const envelope = document.getElementById("envelope");

// Mengambil tombol lanjut
const nextButton = document.getElementById("letterNext");

// Mengambil tulisan petunjuk
const envelopeHint = document.getElementById("envelopeHint");

// Status amplop
let letterOpened = false;


// Ketika amplop diklik
envelope.addEventListener("click", function() {

    // Jika sudah terbuka, jangan ulangi
    if (letterOpened) {
        return;
    }

    // Tambahkan class open
    envelope.classList.add("open");

    // Ubah status menjadi terbuka
    letterOpened = true;

    // Ganti tulisan petunjuk
    envelopeHint.textContent =
        "Surat kecil dariku";

    // Aktifkan tombol lanjut
    nextButton.disabled = false;

    // Efek hati
    createHearts(25);

});


/* =====================================
   BAGIAN 4. MENUJU KARTU ULANG TAHUN
===================================== */

function showBirthday() {

    // Pastikan amplop sudah dibuka
    if (!letterOpened) {
        return;
    }

    // Pindah ke kartu ulang tahun
    goTo("birthdayPage");

    // Hujan hati dan bintang
    createHearts(35);

}


/* =====================================
   BAGIAN 5. MEMBUKA GALERI
===================================== */

function openGallery() {

    goTo("galleryPage");

    createHearts(20);

}


/* =====================================
   BAGIAN 6. MEMBUKA PESAN RAHASIA
===================================== */

function openSecret() {

    // Pindah ke halaman rahasia
    goTo("secretPage");

    // Kosongkan input password
    document.getElementById("passwordInput").value = "";

    // Hapus pesan kesalahan
    document.getElementById("passwordError").textContent = "";

    // Sembunyikan pesan rahasia
    document.getElementById("secretMessage")
        .classList.add("hidden");

}


// Ganti password sesuai keinginanmu
const secretPassword = "2711";


// Fungsi memeriksa password
function checkPassword() {

    // Mengambil isi kotak password
    const input = document.getElementById("passwordInput");

    // Mengambil tempat pesan kesalahan
    const error = document.getElementById("passwordError");

    // Mengambil pesan rahasia
    const message = document.getElementById("secretMessage");


    // Jika password benar
    if (input.value === secretPassword) {

        // Hapus pesan kesalahan
        error.textContent = "";

        // Tampilkan pesan rahasia
        message.classList.remove("hidden");

        // Kosongkan input
        input.value = "";

        // Tampilkan hujan hati
        createHearts(45);

    }

    // Jika password salah
    else {

        error.textContent =
            "Password belum tepat, coba lagi ya sayang! 💗";

        // Pastikan pesan tetap tersembunyi
        message.classList.add("hidden");

        // Kosongkan input
        input.value = "";

    }

}


// Bisa menekan Enter untuk memeriksa password
document.getElementById("passwordInput")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            checkPassword();

        }

    });


/* =====================================
   BAGIAN 7. FOTO DIPERBESAR
===================================== */

function viewPhoto(photoSource) {

    // Ambil popup foto
    const viewer = document.getElementById("photoViewer");

    // Ambil tempat gambar besar
    const largePhoto = document.getElementById("largePhoto");

    // Masukkan sumber foto
    largePhoto.src = photoSource;

    // Tampilkan popup
    viewer.classList.add("show");

}


// Fungsi menutup foto
function closePhoto() {

    document.getElementById("photoViewer")
        .classList.remove("show");

}


// Tutup foto dengan tombol Escape
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closePhoto();

    }

});


/* =====================================
   BAGIAN 8. HUJAN HATI DAN BINTANG
===================================== */

// Tempat partikel ditampilkan
const particleContainer =
    document.getElementById("particle-container");


// Daftar simbol dekorasi
const particleSymbols = [

    "💗",
    "💕",
    "💜",
    "✨",
    "⭐",
    "🌸",
    "♡"

];


// Fungsi membuat hujan hati
function createHearts(amount = 15) {

    // Ulangi sesuai jumlah partikel
    for (let i = 0; i < amount; i++) {

        // Membuat elemen baru
        const particle = document.createElement("span");

        // Tambahkan class CSS
        particle.classList.add("particle");

        // Pilih simbol secara acak
        particle.textContent =
            particleSymbols[
                Math.floor(
                    Math.random() * particleSymbols.length
                )
            ];

        // Posisi horizontal secara acak
        particle.style.left =
            Math.random() * 100 + "vw";

        // Ukuran partikel secara acak
        particle.style.fontSize =
            (15 + Math.random() * 20) + "px";

        // Kecepatan jatuh
        const duration = 3 + Math.random() * 4;

        particle.style.animationDuration =
            duration + "s";

        // Tambahkan partikel ke halaman
        particleContainer.appendChild(particle);

        // Hapus partikel setelah animasi selesai
        setTimeout(function() {

            particle.remove();

        }, duration * 1000);

    }

}


/* =====================================
   BAGIAN 9. HUJAN DEKORASI OTOMATIS
===================================== */

// Setiap 1,5 detik membuat dua partikel
setInterval(function() {

    createHearts(2);

}, 1500);


/* =====================================
   BAGIAN 10. ANIMASI SAAT WEBSITE DIBUKA
===================================== */

window.addEventListener("load", function() {

    createHearts(15);

});
