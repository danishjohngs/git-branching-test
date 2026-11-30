const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const statusMessage = document.getElementById("statusMessage");
const submitBtn = document.getElementById("loginBtn");

function setStatus(message, isError = false) {
  if (!statusMessage) return;
  statusMessage.textContent = message;
  statusMessage.style.color = isError ? "#dc2626" : "#16a34a";
}

function validateCredentials(email, password) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    return "Please enter a valid email address.";
  }
  if (!password || password.length < 6) {
    return "Password must be at least 6 characters.";
  }
  return null;
}

async function fakeAuthRequest(credentials) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const randomOutcome = Math.random() > 0.25;
      if (randomOutcome) {
        resolve({
          token: `sess_${crypto.randomUUID()}`,
          user: { email: credentials.email, role: "member" },
        });
      } else {
        reject(new Error("Invalid email or password."));
      }
    }, 800);
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    const validationError = validateCredentials(email, password);
    if (validationError) {
      setStatus(validationError, true);
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Signing in...";
    setStatus("");

    try {
      const session = await fakeAuthRequest({ email, password });
      localStorage.setItem("auth_token", session.token);
      setStatus(`Welcome back, ${session.user.email}!`);
    } catch (error) {
      setStatus(error.message || "Login failed. Try again.", true);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Login";
    }
  });
}
