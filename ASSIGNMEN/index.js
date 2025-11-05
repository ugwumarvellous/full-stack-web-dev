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
const mail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const password =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
const date = /^\d{4}-\d{2}-\d{2}$/;
const phoneNumber = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
const input = document.querySelector("input");
const error = document.querySelector(".error");

function validate(e) {
  e.preventDefault();
  let fname = document.querySelector(".fname");
  let Nname = fname.value;

  let Rname = names.test(Nname);
  let error = false;
  //console.log(Rname);
  let lname = document.querySelector("#lname");
  let Llane = lname.value;
  let Rlane = names.test(Llane);

  if (!Rname) {
    para.textContent = "incorrect text Pattern!!";
    let error = true;
  }
  if (Llane || Nname < 1) {
    para.textContent = "First Name or Last Name cannot be empty";
    let error = true;
  }
  const email = document.querySelector("#email");
  let Email = email.value;
  let gmail = mail.test(Email);
  if (!gmail) {
    para.textContent = "your email does not match the requirement";
    let error = true;
  } else if (Email.length < 1) {
    para.textContent = "please enter your Email";
    let error = true;
  }
  const pnum = document.getElementById("PNO");
  let phone = pnum.value;
  let UMBER = phoneNumber.test(phone);
  // console.log(UMBER);
  if (!UMBER) {
    para.textContent = "wrong entry";
    let error = true;
  }

  const sword = document.querySelector("#sword");
  let pass = sword.value;
  let Sword = password.test(sword);
  if (pass.length < 8) {
    para.textContent = "password must be atleast 8 characters";
    let error = true;
  } else if (!Sword) {
    para.textContent = "wrong password input";
    let error = true;
  } else if (pass.length < 1) {
    para.textContent = "please, input your password";
    let error = true;
  }
  const pword = document.getElementById("pword");
  let pord = pword.value;
  let Pword = password.test(pord);
  if (Pword.length < 8) {
    para.textContent = "password must be atleast 8 characters";
    let error = true;
  }
  if (!Pword) {
    para.textContent = "wrong password input";
    let error = true;
  } else if (pword.length < 1) {
    para.textContent = "please, confirm your password";
    let error = true;
  }
  if (Pword !== Sword) {
    para.textContent = "wrong password,please re-enter your password";
    let error = true;
  }

  students.forEach((student) => {
    if (Rname || Rlane === student) {
      para.textContent = "Name already exists";
      let error = true;
    }
  });
  if (!error) {
    e.textContent = "";
  }
  formElement.forEach((e) => {
    e.value = "";
  });

  // input.value = "";

  console.log(e);
}
form.addEventListener("submit", validate);
