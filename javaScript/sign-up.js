// signup.js
import { getUsers, saveUsers } from "./users.js";

document.addEventListener("DOMContentLoaded", () => {

  const signupForm = document.querySelector(".signup-form");
  const signUpButton = document.querySelector(".sign-up");
  const messageBox = document.querySelector(".signup-message");

  if (!signupForm) return;

  signupForm.addEventListener("submit", (e) => {
console.log("hello");

    e.preventDefault();

    const name = signupForm.querySelector('input[name="name"]').value.trim();
    const email = signupForm.querySelector('input[name="email"]').value.trim().toLowerCase();
    const password = signupForm.querySelector('input[name="password"]').value;

    messageBox.style.display = "block";

    if (!name || !email || !password) {
      messageBox.style.color = "red";
      messageBox.textContent = "Please fill all fields.";
      return;
    }

    if (password.length < 6) {
      messageBox.style.color = "red";
      messageBox.textContent = "Password must be at least 6 characters.";
      return;
    }

    const users = getUsers();

    if (users.some(u => u.email === email)) {
      messageBox.style.color = "red";
      messageBox.textContent = "Email already registered.";
      return;
    }
    
    users.push({ name, email, password, role: "user" });
    saveUsers(users);

    messageBox.style.color = "green";
    messageBox.textContent = "Signup successful! Redirecting to login...";

    signupForm.reset();

    setTimeout(() => {

        console.log("settimeout")
      window.location.href = "login.html";
    }, 1500);

  });
});
