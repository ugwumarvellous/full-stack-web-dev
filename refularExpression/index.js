// const pattern = /e/;
// // /[0-9]/
// const string = "hi guys";

// if (pattern.test(string)){
//     alert("passed")
// }else{
//     alert("did not pass")
// }
// const pattern = /[a-z]/;
const form = document.querySelector("form");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const emailError = document.querySelector("#email-error");
const button = document.querySelector("button");
function submitForm(e) {
  e.preventDefault();
  const userEmail = email.value;
  const userPassword = password.value;
  let error = false;

  if (userEmail.length < 1) {
    emailError.textContent = "please,email cannot be empty";
    error = true;
  }
  if (!error) {

    document.querySelectorAll(".error").forEach((e) => {
      e.textContent = "";
    });
  }
}
form.addEventListener("submit", submitForm);

