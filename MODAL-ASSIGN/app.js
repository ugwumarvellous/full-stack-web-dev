const modalBac = document.querySelector(".modal-bac");
const open = document.querySelector(".btn");
const close = document.querySelector(".close");

function openModal() {
  modalBac.classList.toggle("active");
}

open.addEventListener("click", openModal);
close.addEventListener("click", openModal);
