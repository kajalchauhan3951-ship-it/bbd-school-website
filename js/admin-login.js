let captcha = Math.random().toString(36).substring(2, 8).toUpperCase();
document.getElementById("captchaBox").innerText = captcha;

document.getElementById("adminForm").addEventListener("submit", function(e){
e.preventDefault();

let u = document.getElementById("username").value;
let p = document.getElementById("password").value;
let c = document.getElementById("captchaInput").value;

if(c !== captcha){
alert("Wrong CAPTCHA");
return;
}

if(u === "bbd" && p === "school123"){
localStorage.setItem("adminLoggedIn","true");
window.location.href = "admin/dashboard.html";
}else{
alert("Wrong login");
}
});