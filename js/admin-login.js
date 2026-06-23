let captcha =
Math.random()
.toString(36)
.substring(2,8)
.toUpperCase();

document.getElementById("captchaBox")
.innerHTML = captcha;

document
.getElementById("adminForm")
.addEventListener("submit", function(e){

e.preventDefault();

const username =
document.getElementById("username").value;

const password =
document.getElementById("password").value;

const userCaptcha =
document.getElementById("captchaInput").value;

if(userCaptcha !== captcha){
    alert("Wrong CAPTCHA");
    return;
}

if(
username === "bbd" &&
password === "school123"
){

localStorage.setItem(
"adminLoggedIn",
"true"
);

window.location.href =
"admin/dashboard.html";

}else{

alert("Wrong Username or Password");

}

});