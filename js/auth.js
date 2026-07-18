/* ==========================================================================
   LIGHT DRIVE - AUTHENTICATION & MULTI-FACTOR TELEMETRY LOGIC
   ========================================================================== */

// --- In-Memory / LocalStorage Users Seed ---
const SEED_USERS = [
  { name: "Alexander Vane", email: "alexander@drive.com", password: "password123", role: "admin" },
  { name: "Mohini Patel", email: "mohini@test.com", password: "password123", role: "customer" }
];

function getUsersDb() {
  let users = localStorage.getItem("light_drive_users");
  if (!users) {
    localStorage.setItem("light_drive_users", JSON.stringify(SEED_USERS));
    return SEED_USERS;
  }
  return JSON.parse(users);
}

function registerUserInDb(name, email, password) {
  let db = getUsersDb();
  if (db.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    return false;
  }
  db.push({ name, email, password, role: "customer" });
  localStorage.setItem("light_drive_users", JSON.stringify(db));
  return true;
}

// --- Login / Sign Up Tab Toggle UI ---
let authMode = "login";
window.toggleAuthMode = function(mode) {
  authMode = mode;
  const loginTab = document.getElementById("tab-login-btn");
  const signupTab = document.getElementById("tab-signup-btn");
  const nameGroup = document.getElementById("name-group");
  const authTitle = document.getElementById("auth-title");
  const authSubtitle = document.getElementById("auth-subtitle");
  const submitText = document.getElementById("btn-submit-text");
  const formHelperRow = document.getElementById("form-helper-row");

  if (!loginTab) return;

  if (mode === "login") {
    loginTab.className = "auth-tab active";
    signupTab.className = "auth-tab inactive";
    nameGroup.style.display = "none";
    document.getElementById("reg-name").removeAttribute("required");
    authTitle.innerText = "WELCOME BACK";
    authSubtitle.innerText = "Please enter your details to continue your journey.";
    submitText.innerHTML = "INITIATE SESSION &nbsp; &rarr;";
    formHelperRow.style.display = "flex";
  } else {
    loginTab.className = "auth-tab inactive";
    signupTab.className = "auth-tab active";
    // Redirect inactive click on Login tab to function
    loginTab.onclick = () => window.toggleAuthMode("login");
    nameGroup.style.display = "block";
    document.getElementById("reg-name").setAttribute("required", "true");
    authTitle.innerText = "JOIN THE PLATFORM";
    authSubtitle.innerText = "Register your driver details to gain immediate fleet access.";
    submitText.innerHTML = "CREATE TELEMETRY PROFILE &nbsp; &rarr;";
    formHelperRow.style.display = "none";
  }
};

// Toggle password visibility eye icon
window.togglePasswordVisibility = function() {
  const pwdInput = document.getElementById("auth-password");
  if (pwdInput.type === "password") {
    pwdInput.type = "text";
  } else {
    pwdInput.type = "password";
  }
};

// --- Submit Authentication Credentials ---
window.handleAuthSubmit = function(event) {
  event.preventDefault();
  const alertEl = document.getElementById("auth-alert");
  alertEl.style.display = "none";

  const email = document.getElementById("auth-email").value.trim().toLowerCase();
  const password = document.getElementById("auth-password").value;

  if (authMode === "login") {
    const db = getUsersDb();
    const matchedUser = db.find(u => u.email.toLowerCase() === email && u.password === password);

    if (matchedUser) {
      localStorage.setItem("light_drive_pending_user", JSON.stringify(matchedUser));
      window.location.href = "two-factor.html";
    } else {
      alertEl.innerText = "AUTHENTICATION ERROR: Telemetry credentials mismatch.";
      alertEl.style.display = "block";
    }
  } else {
    const fullName = document.getElementById("reg-name").value.trim();
    if (!fullName) return;

    const registered = registerUserInDb(fullName, email, password);
    if (registered) {
      const createdUser = { name: fullName, email, password, role: "customer" };
      localStorage.setItem("light_drive_pending_user", JSON.stringify(createdUser));
      window.location.href = "two-factor.html";
    } else {
      alertEl.innerText = "REGISTRATION ERROR: Telemetry profile already exists.";
      alertEl.style.display = "block";
    }
  }
};

// --- OTP Logic & Key Shifts ---
document.addEventListener("DOMContentLoaded", () => {
  // Bind tabs if on login page
  const tabLogin = document.getElementById("tab-login-btn");
  if (tabLogin && tabLogin.className.includes("active")) {
    tabLogin.onclick = () => window.toggleAuthMode("login");
  }

  // OTP autofocus code
  const otpInputs = document.querySelectorAll(".otp-input");
  if (otpInputs.length > 0) {
    otpInputs.forEach((input, index) => {
      // Focus on first input on page load
      if (index === 0) input.focus();

      // Handle typing code
      input.addEventListener("input", (e) => {
        const val = e.target.value;
        // Strip non-numbers
        e.target.value = val.replace(/[^0-9]/g, "");
        
        if (e.target.value.length === 1 && index < otpInputs.length - 1) {
          otpInputs[index + 1].focus();
        }
      });

      // Handle delete backspace
      input.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && e.target.value.length === 0 && index > 0) {
          otpInputs[index - 1].focus();
        }
      });
    });

    // Start 2FA countdown timer
    startOtpCountdown();
  }
});

// Countdown Timer logic
let timerInterval;
function startOtpCountdown() {
  const timerTextEl = document.getElementById("resend-timer-text");
  const timerSecEl = document.getElementById("timer-sec");
  const resendBtn = document.getElementById("btn-resend");
  if (!timerSecEl) return;

  let seconds = 59;
  timerSecEl.innerText = seconds;
  timerTextEl.style.display = "inline";
  resendBtn.style.display = "none";

  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    seconds--;
    timerSecEl.innerText = seconds;
    if (seconds <= 0) {
      clearInterval(timerInterval);
      timerTextEl.style.display = "none";
      resendBtn.style.display = "inline";
      resendBtn.className = "btn-resend-otp";
    }
  }, 1000);
}

// Resend OTP Action
window.resendOtpCode = function(event) {
  event.preventDefault();
  const resendBtn = document.getElementById("btn-resend");
  resendBtn.className = "btn-resend-otp disabled";
  
  // Show notification banner again
  const banner = document.getElementById("simulated-notification");
  if (banner) {
    banner.style.display = "block";
    // Flash gold color to indicate refresh
    banner.style.backgroundColor = "#FFF3D6";
    setTimeout(() => {
      banner.style.backgroundColor = "#FAF6EE";
    }, 500);
  }

  startOtpCountdown();
};

// Submit OTP Code Verification
window.handleOtpSubmit = function(event) {
  event.preventDefault();
  const alertEl = document.getElementById("otp-alert");
  alertEl.style.display = "none";

  // Concatenate OTP inputs
  let code = "";
  for (let i = 1; i <= 6; i++) {
    code += document.getElementById(`otp-${i}`).value;
  }

  if (code === "123456") {
    // Verified
    const pendingUser = JSON.parse(localStorage.getItem("light_drive_pending_user") || "null");
    if (pendingUser) {
      localStorage.setItem("light_drive_session", JSON.stringify(pendingUser));
      localStorage.removeItem("light_drive_pending_user");
      
      // Redirect according to user privilege level
      if (pendingUser.role === "admin" || pendingUser.email.includes("admin")) {
        window.location.href = "admin.html";
      } else {
        window.location.href = "index.html";
      }
    } else {
      window.location.href = "login.html";
    }
  } else {
    alertEl.innerText = "AUTHENTICATION FAIL: Digital token invalid. Please retry.";
    alertEl.style.display = "block";
    
    // Clear inputs and reset focus to first
    for (let i = 1; i <= 6; i++) {
      document.getElementById(`otp-${i}`).value = "";
    }
    document.getElementById("otp-1").focus();
  }
};
