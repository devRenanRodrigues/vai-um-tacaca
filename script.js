// Menu hamburguer
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Rolagem suave
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      navLinks.classList.remove("active");
    }
  });
});

// Botão "Peça agora"
document.querySelector(".order-btn").addEventListener("click", () => {
  window.open("https://wa.me/5591900000000?text=Olá! Quero pedir um Tacacá.", "_blank");
});

// ================= ANIMAÇÃO FADE-IN =================
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return rect.top <= (window.innerHeight || document.documentElement.clientHeight) - 100;
}

const faders = document.querySelectorAll('.fade-in');

function fadeInOnScroll() {
  faders.forEach(fader => {
    if (isInViewport(fader)) {
      fader.classList.add('show');
    }
  });
}

// Inicial
fadeInOnScroll();

// Dispara ao rolar
window.addEventListener('scroll', fadeInOnScroll);
