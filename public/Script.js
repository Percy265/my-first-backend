// script.js
document.addEventListener("DOMContentLoaded", () => {
  const pingBtn = document.getElementById("pingBtn");
  const pingResult = document.getElementById("pingResult");
  if (pingBtn) {
    pingBtn.addEventListener("click", async () => {
      pingResult.textContent = "checking…";
      try {
        const res = await fetch("/api/ping");
        const json = await res.json();
        pingResult.textContent = json.message ?? JSON.stringify(json);
      } catch (err) {
        pingResult.textContent = "Error: " + err.message;
      }
    });
  }

  const contactForm = document.getElementById("contactForm");
  const contactResult = document.getElementById("contactResult");
  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      contactResult.textContent = "sending…";
      const fd = new FormData(contactForm);
      const body = { name: fd.get("name"), message: fd.get("message") };
      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
        const json = await res.json();
        contactResult.textContent = json.ok ? "Message sent!" : "Error";
      } catch (err) {
        contactResult.textContent = "Error: " + err.message;
      }
    });
  }
});
