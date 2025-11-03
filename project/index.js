const accordians = document.querySelectorAll(".accordian");
function handleClick(e) {
  accordians.forEach((accordian) =>
    accordian.classList.remove("active-border")
  );
  const currentTarget = e.currentTarget;
  const info = currentTarget.querySelector(".info");
  info.classList.toggle("active");
  const heading = currentTarget.querySelector(".a-heading");
  currentTarget.classList.toggle("active-border");
  info.classList.toggle("active-border");
}
// function getAccordian(accordian) {
//   accordian.addEventListener("click", handleClick);
// }
//accordians.forEach(getAccordian);
accordians.forEach(function (accordian) {
  accordian.addEventListener("click", handleClick);
});
