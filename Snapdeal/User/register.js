const API = "http://localhost:8000/api";

document
  .getElementById("registerForm")
  .addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const role = document.getElementById("role").value;
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const message = document.getElementById("message");

    if (password !== confirmPassword) {
      message.style.color = "red";
      message.textContent = "Passwords do not match";
      return;
    }

    try {
      const res = await fetch(`${API}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });

      const data = await res.json();
      message.style.color = data.success ? "green" : "red";
      message.textContent = data.message;

      if (data.success) {
        setTimeout(() => (window.location.href = "login.html"), 1000);
      }
    } catch (error) {
      message.style.color = "red";
      message.textContent = "Server not reachable";
    }
  });
