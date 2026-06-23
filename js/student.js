let captcha = Math.random().toString(36).substring(2, 8).toUpperCase();

document.getElementById("captchaBox").innerText = captcha;

document.getElementById("studentForm").addEventListener("submit", function(e){
  e.preventDefault();

  let input = document.getElementById("captchaInput").value;

  if(input !== captcha){
    alert("Wrong CAPTCHA");
    return;
  }

  localStorage.setItem("studentLoggedIn", "true");

  alert("Login Success");
  window.location.href = "index.html";
});