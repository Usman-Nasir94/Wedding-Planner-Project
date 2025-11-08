document.addEventListener('DOMContentLoaded', () => {
  // 1) Grab elements
  const signupForm = document.querySelector('.signup-form');
  const loginForm = document.querySelector('.login-form');

  const signupBtns = document.querySelectorAll('.signup-btn');
  const loginBtns = document.querySelectorAll('.login-btn');

  const signupSubmitBtn = signupForm.querySelector('.input-data button');
  const loginSubmitBtn = loginForm.querySelector('.input-data button');

  // message containers
  const signupMessage = document.querySelector(".signup-message");
  const loginMessage = document.querySelector(".login-message");

  // Helper functions for localStorage users array
  function getUsers() {
    try {
      return JSON.parse(localStorage.getItem('users') || '[]');
    } catch (e) {
      return [];
    }
  }
  function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
  }

  // Save current user
  function setCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  // 3) Signup handler
  function handleSignup() {
    const nameEl = signupForm.querySelector('input[name="name"]');
    const emailEl = signupForm.querySelector('input[name="email"]');
    const pwEl = signupForm.querySelector('input[name="password"]');

    const name = nameEl.value.trim();
    const email = (emailEl.value || '').trim().toLowerCase();
    const password = pwEl.value;

    signupMessage.style.display = "block";

    if (!name || !email || !password) {
      signupMessage.style.color = "red";
      signupMessage.textContent = "Please fill all fields.";
      return;
    }
    if (password.length < 6) {
      signupMessage.style.color = "red";
      signupMessage.textContent = "Password must be at least 6 characters.";
      return;
    }

    const users = getUsers();
    if (users.some(u => u.email === email)) {
      signupMessage.style.color = "red";
      signupMessage.textContent = "This email is already registered.";
      return;
    }

    // store user
    users.push({ name, email, password, role: "user" });
    saveUsers(users);

    // cleanup
    nameEl.value = '';
    emailEl.value = '';
    pwEl.value = '';

    signupMessage.style.color = "green";
    signupMessage.textContent = "Signup successful! Please log in.";

    showLogin(); // switch to login
  }

  // 4) Login handler (with ADMIN merge)
  function handleLogin() {
    const emailEl = loginForm.querySelector('input[name="email"]');
    const pwEl = loginForm.querySelector('input[name="password"]');

    const email = (emailEl.value || '').trim().toLowerCase();
    const password = pwEl.value;

    loginMessage.style.display = "block";

    if (!email || !password) {
      loginMessage.style.color = "red";
      loginMessage.textContent = "Please enter email and password.";
      return;
    }

    // ===== ADMIN LOGIN =====
    const adminEmail = "admin@smartbook.com";
    const adminPassword = "admin123";

    if (email === adminEmail && password === adminPassword) {
      const adminUser = { name: "Admin", email, role: "admin" };
      setCurrentUser(adminUser);

      loginMessage.style.color = "green";
      loginMessage.textContent = "Admin login successful! Redirecting...";

      setTimeout(() => {
        window.location.href = "admin.html";
      }, 800);
      return;
    }

    // ===== NORMAL USER LOGIN =====
    const users = getUsers();
    const user = users.find(u => u.email === email);

    if (!user) {
      loginMessage.style.color = "red";
      loginMessage.textContent = "No account found with this email.";
      return;
    }

    if (user.password !== password) {
      loginMessage.style.color = "red";
      loginMessage.textContent = "Incorrect password.";
      return;
    }

    // success
    const loggedUser = { ...user, role: "user" };
    setCurrentUser(loggedUser);

    loginMessage.style.color = "green";
    loginMessage.textContent = `Login successful! Welcome back, ${user.name}.`;

    // Redirect after short delay (use postLoginRedirect if present)
    setTimeout(() => {
      const redirectTo = sessionStorage.getItem('postLoginRedirect') || 'home.html';
      sessionStorage.removeItem('postLoginRedirect');
      window.location.href = redirectTo;
    }, 800);
  }

  // 5) Switch functions
  function showSignup() {
    signupForm.classList.remove('hidden');
    loginForm.classList.add('hidden');
    setActiveSwitch('signup');
  }
  function showLogin() {
    loginForm.classList.remove('hidden');
    signupForm.classList.add('hidden');
    setActiveSwitch('login');
  }

  function setActiveSwitch(type) {
    signupBtns.forEach(b => b.classList.toggle('active-switch', type === 'signup'));
    loginBtns.forEach(b => b.classList.toggle('active-switch', type === 'login'));
  }

  // attach listeners
  signupBtns.forEach(btn => btn.addEventListener('click', showSignup));
  loginBtns.forEach(btn => btn.addEventListener('click', showLogin));

  signupSubmitBtn.addEventListener('click', (e) => {
    e.preventDefault();
    handleSignup();
  });

  loginSubmitBtn.addEventListener('click', (e) => {
    e.preventDefault();
    handleLogin();
  });

  // default behaviour: if opening page asked to show signup, do that
  if (sessionStorage.getItem('openSignup')) {
    showSignup();
    sessionStorage.removeItem('openSignup');
  } else {
    showLogin();
  }
});
