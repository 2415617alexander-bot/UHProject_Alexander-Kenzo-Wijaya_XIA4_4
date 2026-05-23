const jam = new Date().getHours();
const salam = jam < 12 ? "Selamat pagi" : jam < 15 ? "Selamat siang" : jam < 18 ? "Selamat sore" : "Selamat malam";

console.log(`%c${salam}! 👋`, "font-size:16px; font-weight:bold; color:#3b5bdb;");
console.log("%cSelamat datang di Website Report Siswa Kelas XI – TIK", "color:#6b7280;");

window.addEventListener("load", () => {
  console.log("Halaman berhasil dimuat: " + new Date().toLocaleString("id-ID"));
});


const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }, i * 100);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".project-card").forEach(card => {
  card.style.opacity = "0";
  card.style.transform = "translateY(20px)";
  card.style.transition = "opacity 0.4s ease, transform 0.4s ease";
  observer.observe(card);
});
