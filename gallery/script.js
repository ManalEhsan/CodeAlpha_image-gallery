let images = ["img1.jpg", "img2.jpg", "img3.jpg"];
let currentIndex = 0;

/* LIGHTBOX */
function openLightbox(index) {
  currentIndex = index;
  document.getElementById("lightbox").style.display = "flex";
  document.getElementById("lightbox-img").src = images[currentIndex];
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

function changeImage(step) {
  currentIndex += step;

  if (currentIndex < 0) currentIndex = images.length - 1;
  if (currentIndex >= images.length) currentIndex = 0;

  document.getElementById("lightbox-img").src = images[currentIndex];
}

/* FILTER */
function filterSelection(category) {
  let cards = document.getElementsByClassName("card");

  for (let i = 0; i < cards.length; i++) {
    if (category === "all" || cards[i].classList.contains(category)) {
      cards[i].style.display = "block";
    } else {
      cards[i].style.display = "none";
    }
  }
}