let captcha =
Math.random()
.toString(36)
.substring(2,8)
.toUpperCase();

document.getElementById("captchaBox")
.innerHTML = captcha;

document
.getElementById("studentForm")
.addEventListener("submit", function(e){

e.preventDefault();

let userCaptcha =
document
.getElementById("captchaInput")
.value;

if(userCaptcha !== captcha){
    alert("Wrong CAPTCHA");
    return;
}

localStorage.setItem(
"studentLoggedIn",
"true"
);

alert("Login Successful");

window.location.href="index.html";

});