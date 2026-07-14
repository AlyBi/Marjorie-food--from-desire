// Effet Waooo : Apparition fluide au défilement
const revealElements = document.querySelectorAll(".reveal");

const scrollReveal = () => {
  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (elementTop < windowHeight - 100) {
      element.classList.add("active");
    }
  });
};

window.addEventListener("scroll", scrollReveal);
window.addEventListener("load", scrollReveal); // Lancement au chargement initial
// SCRIPT DE LA LIGHTBOX POUR LE ZOOM SUR LES 9 IMAGES
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const zoomableImages = document.querySelectorAll(".zoomable");
const lightboxClose = document.querySelector(".lightbox-close");

zoomableImages.forEach((img) => {
  img.addEventListener("click", () => {
    lightbox.classList.add("show");
    lightboxImg.src = img.src;
    document.body.style.overflow = "hidden"; // Bloque le défilement arrière
  });
});

const closeLightbox = () => {
  lightbox.classList.remove("show");
  document.body.style.overflow = ""; // Rétablit le défilement
};

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target !== lightboxImg) {
    closeLightbox();
  }
});
// Afficher/Masquer le bouton selon le scroll
document.addEventListener("DOMContentLoaded", () => {
  const scrollBtn = document.getElementById("scroll-to-top");
  if (scrollBtn) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 200) {
        // S'affiche après 200px de scroll [3]
        scrollBtn.style.opacity = "1";
        scrollBtn.style.pointerEvents = "auto";
      } else {
        scrollBtn.style.opacity = "0";
        scrollBtn.style.pointerEvents = "none";
      }
    });
  }
});
