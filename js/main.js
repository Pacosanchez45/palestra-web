const philosophyImages = [
  "img/interior.jpg",
  "img/interior2.png",
  "img/interior3.png"
];

const philosophyImage = document.getElementById("philosophy-image");
const prevBtn = document.querySelector(".slider-btn.prev");
const nextBtn = document.querySelector(".slider-btn.next");

let currentImageIndex = 0;

function updatePhilosophyImage(index) {
  philosophyImage.style.opacity = "0.35";

  setTimeout(() => {
    philosophyImage.src = philosophyImages[index];
    philosophyImage.style.opacity = "1";
  }, 180);
}

if (philosophyImage && prevBtn && nextBtn) {
  prevBtn.addEventListener("click", () => {
    currentImageIndex =
      (currentImageIndex - 1 + philosophyImages.length) % philosophyImages.length;
    updatePhilosophyImage(currentImageIndex);
  });

  nextBtn.addEventListener("click", () => {
    currentImageIndex = (currentImageIndex + 1) % philosophyImages.length;
    updatePhilosophyImage(currentImageIndex);
  });

  const mobileHeader = document.getElementById("mobileHeader");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileNav = document.getElementById("mobileNav");
  const mainHeader = document.querySelector(".header");

  function toggleMobileHeaderOnScroll() {
    if (!mobileHeader || !mainHeader) return;

    if (window.innerWidth > 700) {
      mobileHeader.classList.remove("is-visible");
      return;
    }

    const headerBottom = mainHeader.getBoundingClientRect().bottom;

    if (headerBottom <= 0) {
      mobileHeader.classList.add("is-visible");
    } else {
      mobileHeader.classList.remove("is-visible");
      mobileNav.classList.remove("is-open");
      hamburgerBtn.classList.remove("is-active");
    }
  }

  if (hamburgerBtn && mobileNav) {
    hamburgerBtn.addEventListener("click", () => {
      hamburgerBtn.classList.toggle("is-active");
      mobileNav.classList.toggle("is-open");
    });
  }

  window.addEventListener("scroll", toggleMobileHeaderOnScroll);
  window.addEventListener("resize", toggleMobileHeaderOnScroll);
  window.addEventListener("load", toggleMobileHeaderOnScroll);
}