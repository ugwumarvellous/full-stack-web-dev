const pattern = /e/;
// /[0-9]/
const string = "hi guys";

if (pattern.test(string)){
    alert("passed")
}else{
    alert("did not pass")
}