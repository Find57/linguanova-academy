
/* LINGUANOVA INTERACTIVE SYSTEM */

const menuToggle = document.getElementById("menuToggle");
const mainMenu = document.getElementById("mainMenu");

menuToggle.addEventListener("click", () => {
  mainMenu.classList.toggle("active");

  menuToggle.textContent =
    mainMenu.classList.contains("active") ? "✕" : "☰";
});

document.querySelectorAll("#mainMenu a").forEach(link => {
  link.addEventListener("click", () => {
    mainMenu.classList.remove("active");
    menuToggle.textContent = "☰";
  });
});

/* HERO ANIMATION */

const heroSymbol = document.querySelector(".hero-symbol");

if (heroSymbol) {
  heroSymbol.addEventListener("click", () => {
    heroSymbol.style.transform = "rotateY(360deg)";
    setTimeout(() => {
      heroSymbol.style.transform = "";
    }, 800);
  });
}

/* SCROLL REVEAL */

const sections = document.querySelectorAll(".section");

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.15 });

sections.forEach(section => {
  revealObserver.observe(section);
});
