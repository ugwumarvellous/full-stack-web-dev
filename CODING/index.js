const btn = document.querySelector(".btn");
function random(number) {
  return Math.floor(Math.random() * (number + 1));
}
function bgChange(j) {
  const rndCol = `rgb(${random(255)} ${random(255)} ${random(255)})`;
  j.target.style.backgroundColor = rndCol;
  console.log(j);
}
btn.addEventListener("click", bgChange);
const textBox = document.querySelector("#textBox");
const output = document.querySelector("#output");

textBox.addEventListener("keydown", (event) => {
  output.textContent = ` you pressed "${event.key}"`;
});

const form = document.querySelector("form");
const fname = document.getElementById("fname");
const lname = document.getElementById("lname");
const para = document.querySelector("p");

form.addEventListener("submit", (e) => {
  if (fname.value === "" || lname.value === "") {
    e.preventDefault();
    para.textContent = "You need to fill in both names!";
  }
});
const time = document.querySelector(".time");
const container = document.querySelector(".container");
const set = document.querySelector(".set");
  let newopt = "";
function change(e) {
  let inputValue = set.value;
if(newopt !==inputValue){
  const target = e.target.inputValue;

  console.log(inputValue);

  time.textContent = `${inputValue}`;
}
}
container.addEventListener("click", change);
