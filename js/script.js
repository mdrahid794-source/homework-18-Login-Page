let infoError = document.getElementById("infoError");
let login = document.getElementById("login");
let password = document.getElementById("password");
let email = document.getElementById("email");

login.addEventListener("click", () => {
  if (email.value == "" ||password.value == "") {
    infoError.style.display = "block";
  } else {
    if (email.value == "rahid0@gmail.com" && password.value == "123456") {
        alert("Email and password Milche")
    } else {
        alert("Email and password Mile Nai")
    }
  }
});
