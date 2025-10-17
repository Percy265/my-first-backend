const express = require("express");
const path = require("path");
const app = express();

// 🧠 Show directory info for debugging
console.log("Current working directory:", process.cwd());
console.log("Current file directory (__dirname):", __dirname);
console.log("Public folder path:", path.join(__dirname, "public"));

// ✅ Serve static files correctly
app.use(express.static(path.join(__dirname, "public")));

// ✅ Home route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});
// API routes (add these above app.listen)
app.get("/api/ping", (req, res) => {
  res.json({ message: "pong", now: Date.now() });
});

// simple in-memory store for demo (we'll replace with DB later)
const messages = [];

app.post("/api/contact", express.json(), (req, res) => {
  const { name, message } = req.body || {};
  if (!name || !message) return res.status(400).json({ ok: false, error: "name+message required" });
  const m = { id: messages.length + 1, name, message, createdAt: new Date().toISOString() };
  messages.push(m);
  console.log("Saved message:", m);
  res.json({ ok: true, message: "saved", data: m });
});

// debug route to view messages (later protect this)
app.get("/api/messages", (req, res) => {
  res.json(messages);
});


// ✅ Start the server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});


