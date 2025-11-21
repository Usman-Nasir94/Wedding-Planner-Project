// login.js
import { getUsers, setCurrentUser } from "./users.js";

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.querySelector(".login-form");
  const messageBox = document.querySelector(".login-message");

  if (!loginForm) return;

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = loginForm.querySelector('input[name="email"]').value.trim().toLowerCase();
    const password = loginForm.querySelector('input[name="password"]').value;

    messageBox.style.display = "block";

    if (!email || !password) {
      messageBox.style.color = "red";
      messageBox.textContent = "Please enter email and password.";
      return;
    }

    // Admin
    if (email === "admin@smartbook.com" && password === "admin123") {
      setCurrentUser({ name: "Admin", email, role: "admin" });

      messageBox.style.color = "green";
      messageBox.textContent = "Admin login successful!";
      
      setTimeout(() => window.location.href = "admin.html", 800);
      return;
    }

    const users = getUsers();
    const user = users.find(u => u.email === email);

    if (!user) {
      messageBox.style.color = "red";
      messageBox.textContent = "No user found.";
      return;
    }

    if (user.password !== password) {
      messageBox.style.color = "red";
      messageBox.textContent = "Incorrect password.";
      return;
    }

    setCurrentUser({ ...user });

    messageBox.style.color = "green";
    messageBox.textContent = "Login successful! Redirecting...";

    setTimeout(() => window.location.href="home.html", 1000);
  });
});
