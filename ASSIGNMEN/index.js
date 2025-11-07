const students = [
  "Marvellous",
  "Mmesoma",
  "James",
  "Martha",
  "Goodness",
  "Gloria",
  "Emmanuel",
  "Godswill",
];
const container = document.querySelector(".container");
const form = document.querySelector("form");
const formElement = document.querySelectorAll(".formElement");
const button = document.querySelector("button");
const para = document.querySelector("p");
const names = /^[a-z,.'-]+$/;
const mail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// const password = /^[a-zA-Z0-9!@#$%^&*]{6,16}$/;
// const password = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,16}$/;
const password = /^(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,16}$/;

const date = /^\d{4}-\d{2}-\d{2}$/;
const phoneNumber = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
const input = document.querySelectorAll(".input");
const error = document.querySelector(".error");

function validate(e) {
  e.preventDefault();
  let fname = document.querySelector(".fname");
  let Nname = fname.value.toLowerCase();

  let Rname = names.test(Nname.toLowerCase());
  let error = false;
  //console.log(Rname);
  let lname = document.querySelector("#lname");
  let Llane = lname.value.toLowerCase();
  let Rlane = names.test(Llane.toLowerCase());
  //FIRST NAME VALIDATION
  if (!Rname) {
    para.textContent = "incorrect text Pattern!!";
    let error = true;
  } else if (Nname.length < 1) {
    para.textContent = "First Name cannot be empty";
    let error = true;
  }
  //LAST NAME VALIDATION
  if (!Rlane) {
    para.textContent = "incorrect text Pattern!!";
    let error = true;
  } else if (Rlane.length < 1) {
    para.textContent = "First Name cannot be empty";
    let error = true;
  }
  console.log(Rlane);
  console.log(Rname);
  //EMAIL VALIDATION
  const email = document.querySelector("#email");
  let Email = email.value;
  let gmail = mail.test(Email);
  if (Email.length < 1) {
    para.textContent = "please enter your Email";
    let error = true;
  } else if (!gmail) {
    para.textContent = "your email does not match the requirement";
    let error = true;
  }
  //PHONE NUMBER VALIDATION
  const pnum = document.getElementById("PNO");
  let phone = pnum.value;
  let UMBER = phoneNumber.test(phone);
  // console.log(UMBER);
  // if (phone.length > 10) {
  //   para.textContent = "phone number must not be more than 10 digits";
  // }
   if (!UMBER) {
    para.textContent = "wrong entry";
    let error = true;
  }
  // password validation
  const pword = document.querySelector("#pword");
  let word = pword.value.trim();
  let special = password.test(word);
  if (word.length < 1) {
    para.textContent = "please,enter your password";
  } else if (!special) {
    para.textContent =
      "password must contain one letter,special characters, must be a minimum of 8 characters and maximmum of 16 characters";
  }
  // console.log(word);
  // console.log(!special);
  const sword = document.getElementById("sword");
  let confirmSword = sword.value.trim();

  if (confirmSword !== word) {
    para.textContent = "password does not correspond";
  }
  // console.log(confirmSword);
  // console.log(confirmSword !== word);

  const changeType = document.querySelector("#changetype");
  changeType.addEventListener("change", function () {
    if (this.checked) {
      word.setAttribute("type", "text");
      confirmSword.setAttribute("type", "text");
    } else {
      word.setAttribute("type", "password");
      confirmSword.setAttribute("type", "password");
    }
  });

  students.forEach((student) => {
    if (Nname || Llane.includes(student)) {
      //const exception = student.includes(Nname || Llane);
      para.textContent = "Name or last name already exists";
    }
  });
  input.forEach((i) => {
    if (error == false) {
      i.textContent = "";
    }
  });
}

form.addEventListener("submit", validate);
