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
}