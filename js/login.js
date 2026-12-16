let messageError = document.querySelector("#loginError");
let loginForm = document.querySelector("#loginForm");
let loginBtn = document.querySelector(".loginBtn");
let emailInput = document.querySelector("#loginEmail");
let passwordInput = document.querySelector("#loginPassword");
let emailError = document.querySelector("#emailError");
let passwordError = document.querySelector("#passwordError");

function validateEmail(email) {
  if (email.trim() === "" || !email.includes("@") || !email.includes(".")) {
    return false;
  }
  return true;
}
function validatePassword(password) {
  if (password.trim() === "" || password.length < 6) {
    return false;
  }
  return true;
}

emailInput.addEventListener("input", () => {
  emailInput.classList.remove("inputError");
  emailError.textContent = "";
});

passwordInput.addEventListener("input", () => {
  passwordInput.classList.remove("inputError");
  passwordError.textContent = "";
});

loginForm.addEventListener("submit", (e) => {
  messageError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  e.preventDefault();
  let email = emailInput.value.trim();
  let password = passwordInput.value.trim();

  if (!email) {
    emailError.textContent = "الرجاء إدخال البريد الإلكتروني.";
  } else if (!password) {
    passwordError.textContent = "الرجاء إدخال كلمة المرور.";
  } else if (!validateEmail(email)) {
    emailError.textContent = "الرجاء إدخال بريد إلكتروني صالح.";
    emailInput.classList.add("inputError");
  } else if (!validatePassword(password)) {
    passwordError.textContent = "الرجاء إدخال كلمة مرور صالحة.";
    passwordInput.classList.add("inputError");
  } else {
    localStorage.setItem("isAuraLoggedIn", "true");
    localStorage.setItem("auraUserEmail", email);
    window.location.href = "dashboard.html";
  }
});
