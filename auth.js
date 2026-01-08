document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("login-form");
  const signupForm = document.getElementById("signup-form");
  const showSignup = document.getElementById("show-signup");
  const showLogin = document.getElementById("show-login");
  const navLinks = document.getElementById("nav-links");
  const formTitle = document.getElementById("form-title");
  const formSubtitle = document.getElementById("form-subtitle");

  // ---------------------------
  // Switch between forms
  // ---------------------------
  function switchToSignup() {
    if (loginForm) loginForm.classList.add("hidden");
    if (signupForm) signupForm.classList.remove("hidden");
    formTitle.textContent = "Sign Up for FansClub";
    formSubtitle.textContent = "Create your account to join creators.";
  }

  function switchToLogin() {
    if (signupForm) signupForm.classList.add("hidden");
    if (loginForm) loginForm.classList.remove("hidden");
    formTitle.textContent = "Login to FansClub";
    formSubtitle.textContent = "Access your account to support creators.";
  }

  if (showSignup) showSignup.addEventListener("click", e => { e.preventDefault(); switchToSignup(); });
  if (showLogin) showLogin.addEventListener("click", e => { e.preventDefault(); switchToLogin(); });

  // ---------------------------
  // Navbar update
  // ---------------------------
  function renderNavbar(loggedIn) {
    if (loggedIn) {
      navLinks.innerHTML = `
        <li><a href="index.html">Home</a></li>
        <li><a href="creator.html">Creators</a></li>
        <li><a href="#" id="logout-btn" class="signup-btn">Logout</a></li>
      `;
      document.getElementById("logout-btn").addEventListener("click", (e) => {
        e.preventDefault();
        localStorage.removeItem("fansclubLoggedIn");
        renderNavbar(false);

        // Reset forms if on login page
        if (loginForm && signupForm) {
          loginForm.classList.remove("hidden");
          signupForm.classList.add("hidden");
          loginForm.innerHTML = `
            <label for="login-email">Email</label>
            <input type="email" id="login-email" placeholder="Enter your email" required>
            <label for="login-password">Password</label>
            <input type="password" id="login-password" placeholder="Enter your password" required>
            <button type="submit" class="auth-btn">Login</button>
            <p class="switch">Don't have an account? <a href="#" id="show-signup">Sign Up</a></p>
          `;
          signupForm.innerHTML = `
            <label for="signup-name">Name</label>
            <input type="text" id="signup-name" placeholder="Enter your name" required>
            <label for="signup-email">Email</label>
            <input type="email" id="signup-email" placeholder="Enter your email" required>
            <label for="signup-password">Password</label>
            <input type="password" id="signup-password" placeholder="Create a password" required>
            <button type="submit" class="auth-btn">Sign Up</button>
            <p class="switch">Already have an account? <a href="#" id="show-login">Login</a></p>
          `;
          formTitle.style.display = "block";
          formSubtitle.style.display = "block";
        }
      });
    } else {
      navLinks.innerHTML = `
        <li><a href="index.html">Home</a></li>
        <li><a href="creator.html">Creators</a></li>
        <li id="login-link"><a href="login.html">Login</a></li>
        <li id="signup-link"><a href="login.html?signup=true" class="signup-btn">Sign Up</a></li>
      `;
    }
  }

  // ---------------------------
  // Restore navbar state
  // ---------------------------
  const savedState = localStorage.getItem("fansclubLoggedIn");
  if (savedState) renderNavbar(true);
  else renderNavbar(false);

  // ---------------------------
  // Validation helpers
  // ---------------------------
  function showInlineError(input, message) {
    let errorBox = input.nextElementSibling;
    if (!errorBox || !errorBox.classList.contains("inline-error")) {
      errorBox = document.createElement("div");
      errorBox.className = "inline-error";
      input.insertAdjacentElement("afterend", errorBox);
    }
    errorBox.textContent = message;
    input.classList.remove("valid");
    input.classList.add("invalid");
    return false;
  }

  function clearInlineError(input) {
    let errorBox = input.nextElementSibling;
    if (errorBox && errorBox.classList.contains("inline-error")) {
      errorBox.textContent = "";
    }
    input.classList.remove("invalid");
    input.classList.add("valid");
    return true;
  }

  // ---------------------------
  // Signup validation + success
  // ---------------------------
  if (signupForm) {
    const nameInput = document.getElementById("signup-name");
    const emailInput = document.getElementById("signup-email");
    const passwordInput = document.getElementById("signup-password");

    function validateSignup() {
      let valid = true;
      if (!nameInput.value.trim()) { showInlineError(nameInput, "Name is required."); valid = false; } else clearInlineError(nameInput);
      if (!emailInput.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) { showInlineError(emailInput, "Enter a valid email."); valid = false; } else clearInlineError(emailInput);
      if (passwordInput.value.length < 6) { showInlineError(passwordInput, "Password must be at least 6 characters."); valid = false; } else clearInlineError(passwordInput);
      return valid;
    }

    nameInput.addEventListener("input", validateSignup);
    emailInput.addEventListener("input", validateSignup);
    passwordInput.addEventListener("input", validateSignup);

    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateSignup()) return;

      formTitle.style.display = "none";
      formSubtitle.style.display = "none";
      signupForm.innerHTML = `
        <div class="success-message">
          <h2>Welcome 🎉</h2>
          <p>You’re now signed up to FansClub! Explore exclusive content and connect with creators.</p>
          <a href="creator.html" class="auth-btn">Go to Creator Page</a>
        </div>
      `;
      localStorage.setItem("fansclubLoggedIn", "true");
      renderNavbar(true);
    });
  }

  // ---------------------------
  // Login validation + success
  // ---------------------------
  if (loginForm) {
    const emailInput = document.getElementById("login-email");
    const passwordInput = document.getElementById("login-password");

    function validateLogin() {
      let valid = true;
      if (!emailInput.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) { showInlineError(emailInput, "Enter a valid email."); valid = false; } else clearInlineError(emailInput);
      if (!passwordInput.value.trim()) { showInlineError(passwordInput, "Password is required."); valid = false; } else clearInlineError(passwordInput);
      return valid;
    }

    emailInput.addEventListener("input", validateLogin);
    passwordInput.addEventListener("input", validateLogin);

    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateLogin()) return;

      formTitle.style.display = "none";
      formSubtitle.style.display = "none";
      loginForm.innerHTML = `
        <div class="success-message">
          <h2>Welcome back 🎉</h2>
          <p>You’re logged in. Enjoy supporting your favorite creators!</p>
          <a href="creator.html" class="auth-btn">Go to Creator Page</a>
        </div>
      `;
      localStorage.setItem("fansclubLoggedIn", "true");
      renderNavbar(true);
    });
  }
});