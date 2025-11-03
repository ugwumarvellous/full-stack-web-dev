const mainImage = document.querySelector(".main-image");
const imageGrid = document.querySelector(".image-grid");
const imageContainer = document.querySelector(".image-container");

// const images = [
//   { id: 1, alt: "first-image", url: "images (10).jpg " },
//   { id: 2, alt: "second-image", url: "images (8) - Copy.jpg " },
//   { id: 3, alt: "third-image", url: "images.jpg " },
//   { id: 4, alt: "fourth-image", url: "images (5).jpg " },
// ];

function createImage(image) {}
function handleGallery() {
  //creating individual image in the image grid
  images.forEach(function (image) {
    const newImage = document.createElement("img");
    newImage.setAttribute("src", image.url);
    newImage.setAttribute("id", image.id);
    newImage.classList.add("grid-item");
    imageGrid.appendChild(newImage);

    //newImage(image);
    newImage.addEventListener("click", () => {
      mainImage.setAttribute("src", image.url);
      mainImage.setAttribute("alt", image.url);
    });
  });
}
handleGallery();

// function handleTiming() {
//   let number = parseInt(count.textContent);
//   number++;

//   count.textContent = number;
// }

// const interval = setInterval(handleTiming, 1000, 1);
// function removeTiming() {
//   clearInterval(interval);
// }

// setTimeout(removeTiming, 1000 * 20);function handleTiming() {
//   let number = parseInt(count.textContent);
//   number++;

//   count.textContent = number;
// }

// const interval = setInterval(handleTiming, 1000, 1);
// function removeTiming() {
//   clearInterval(interval);
// }

// setTimeout(removeTiming, 1000 * 20);

