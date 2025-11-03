const slides = document.querySelector(".slides");
const images = document.querySelectorAll(".slides img");
let index = 0;
// function showImage() {
//   document.querySelector("carouselImg").src = images[index];
// }
document.querSelector(".next").onclick = () => {
  index = (index + 1) % images.length;
  slides.style.transform = `translatex(-${index + 300}px)`;
};

// function nextImage() {
//   index = (index + 1) % images.length;
//   showImage();
// }

document.querySelector(".prev").onclick = () => {
  index = (index - 1 + images.length) % images.length;
  slides.style.transform = `translatex(-${index + 300}px)`;
};
