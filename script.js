// Scroll ke bagian about
function scrollKe( {
  document.getElementById("about").scrollIntoView({
    behavior: "smooth"
  });
}

// Tombol kontak
function tampilPesan() {
  alert("Silakan hubungi saya melalui whatssap dan email d!");
}

// Animasi saat scroll
const animasi = document.querySelectorAll(".animate");

window.addEventListener("scroll", () => {
  animasi.forEach(el => {
    const posisi = el.getBoundingClientRect().top;
    if (posisi < window.innerHeight - 100) {
      el.classList.add("show");
    }
  });
});