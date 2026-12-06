const API = "http://localhost:8000/api";

document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");

  try {
    const res = await fetch(`${API}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!data.success) {
      message.style.color = "red";
      message.textContent = data.message;
      return;
    }

    // save the token and user so other pages can use them
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    message.style.color = "green";
    message.textContent = data.message;

    setTimeout(() => {
      window.location.href = "homepage.html";
    }, 800);
  } catch (error) {
    message.style.color = "red";
    message.textContent = "Server not reachable";
  }
});
