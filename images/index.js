const modalbody = document.querySelector(".modal");
const mainimages = document.querySelectorAll(".images");
const container = document.querySelector(".container");
const close = document.querySelector(".close");
const modalimages = document.querySelector(".modal-img");
const modalImg = document.querySelector(".close");
const caption = document.querySelector("#caption");

function zoomView() {
  

  //console.log(target);

  //
  modal.classList.add("active");
  modalimages.src = image.src;
  text.innerHtml = image.alt;
}
mainimages.forEach((image) => {
  flower.addEventListener("click", zoomView);
});
close.onclick = function () {
  modal.style.display = "none";
};
// function handleTiming() {
//   let number = parseInt(count.textContent);
//   number++;

//   count.textContent = number;
// }

// const interval = setInterval(handleTiming, 1000, 1);
// function removeTiming() {
//   clearInterval(interval);
// }

// const set = setTimeout(removeTiming, 1000 * 20);
// for (let i = set; i <= set; i++)
//   if (set == 19) {
//     countainer.textContent = "End of countDown";
//   }
