const nameField = document.getElementById("name");
const emailField = document.getElementById("email");
const phoneField = document.getElementById("phone");
const passwordField = document.getElementById("password");
const strength = document.getElementById("strengthBox");

// Show message
function showMessage(text, success){
  const box = document.getElementById("messageBox");
  box.style.display = "block";
  box.className = success ? "successBox" : "errorBox";
  box.textContent = text || "";
}

// ----------------------
// REAL-TIME VALIDATION
// ----------------------

// Name
nameField.addEventListener("input", () => {
  if(nameField.value.trim() === ""){
    showMessage("Name is required", false);
  } else {
    showMessage("");
  }
});

// Email
emailField.addEventListener("input", () => {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if(emailField.value.trim() === ""){
    showMessage("Email is required", false);
  }
  else if(!pattern.test(emailField.value)){
    showMessage("Invalid email format", false);
  }
  else{
    showMessage("");
  }
});

// Phone
phoneField.addEventListener("input", () => {
  phoneField.value = phoneField.value.replace(/\D/g, "").slice(0,10);

  if(phoneField.value.length < 10){
    showMessage("Phone must be exactly 10 digits", false);
  } else {
    showMessage("");
  }
});

// Password + strength
passwordField.addEventListener("input", () => {

  const value = passwordField.value;
  const strongRule = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

  if(value.length === 0){
    strength.className = "";
    showMessage("Password is required", false);
    return;
  }

  if(value.length < 6){
    strength.className = "weak";
    showMessage("Password too weak", false);
  }
  else if(!strongRule.test(value)){
    strength.className = "medium";
    showMessage("Add uppercase, lowercase and number", false);
  }
  else{
    strength.className = "strong";
    showMessage("Strong password ✔", true);
  }
});

// ----------------------
// Show / Hide password
// ----------------------
document.getElementById("togglePassword").onclick = function () {
  passwordField.type =
    passwordField.type === "password" ? "text" : "password";

  this.textContent =
    passwordField.type === "password" ? "Show" : "Hide";
};

// ----------------------
// Dark mode
// ----------------------
document.getElementById("modeBtn").onclick = function(){
  document.body.classList.toggle("dark");

  this.textContent =
    document.body.classList.contains("dark")
      ? "☀️ Light Mode"
      : "🌙 Dark Mode";
};

// ----------------------
// Submit validation
// ----------------------
document.getElementById("myForm").addEventListener("submit", function(e){
  e.preventDefault();

  if(
    nameField.value.trim() &&
    emailField.value.trim() &&
    phoneField.value.length === 10 &&
    strength.className === "strong"
  ){
    showMessage("Form submitted successfully 🎉", true);
    this.reset();
    strength.className = "";
  } else {
    showMessage("Fix errors before submitting", false);
  }
});
