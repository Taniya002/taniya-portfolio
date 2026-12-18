require("dotenv").config();
const https = require("https");
const express = require("express"), cors = require("cors"), { rateLimit } = require("express-rate-limit");
const mongoose = require("mongoose"), nodemailer = require("nodemailer");

const app = express();
app.set("trust proxy", 1); // needed on Render so rate limiting sees real IPs
app.use(express.json({ limit: "10kb" }));
// Allowed websites. Set ALLOWED_ORIGIN in .env (no slash at the end). Localhost works by default.
const origins = (process.env.ALLOWED_ORIGIN || "http://localhost:5173,http://127.0.0.1:5173").split(",").map(s => s.trim()).filter(Boolean);
app.use(cors({ origin: origins }));
app.use("/api/", rateLimit({ windowMs: 15 * 60 * 1000, max: 10 }));

// MongoDB is optional. Without MONGODB_URI the messages are not stored, only the alerts are sent.
let dbReady = false;
const Msg = mongoose.model("Message", new mongoose.Schema(
  { name: String, contact: String, service: String, budget: String, msg: String }, { timestamps: true }));

// Optional email alert. Works only if SMTP_USER and SMTP_PASS are set.
const mailer = process.env.SMTP_USER
  ? nodemailer.createTransport({ service: "gmail", auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } })
  : null;

// Optional Telegram alert: needs TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID.
// Uses the https module with IPv4 and a 30 second timeout (more reliable than fetch on some networks).
const tgOn = !!(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);
const tg = (d) => new Promise((resolve, reject) => {
  const text = `New enquiry\nName: ${d.name}\nContact: ${d.contact}\nService: ${d.service}\nBudget: ${d.budget || "-"}\n\n${d.msg}`;
  const body = JSON.stringify({ chat_id: process.env.TELEGRAM_CHAT_ID, text });
  const req = https.request({
    hostname: "api.telegram.org", path: `/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, method: "POST",
    family: 4, timeout: 30000,
    headers: { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(body) }
  }, (res) => {
    let out = ""; res.on("data", c => out += c);
    res.on("end", () => { if (res.statusCode !== 200) console.error("Telegram alert failed:", res.statusCode, out); else console.log("Telegram alert sent"); resolve(); });
  });
  req.on("timeout", () => req.destroy(new Error("Telegram request timed out")));
  req.on("error", reject);
  req.write(body); req.end();
});

const clean = (v, n) => String(v || "").trim().slice(0, n);

app.get("/health", (_, res) => res.send("ok"));

app.post("/api/contact", async (req, res) => {
  const b = req.body || {};
  if (b.website) return res.json({ ok: true }); // hidden field filled = bot, pretend success
  const d = { name: clean(b.name, 100), contact: clean(b.contact, 100), service: clean(b.service, 60),
              budget: clean(b.budget, 40), msg: clean(b.msg, 2000) };
  if (!d.name || !d.contact || !d.msg) return res.status(400).json({ error: "Please fill name, contact and message." });
  if (!dbReady && !mailer && !tgOn) {
    console.error("No alert is set up. Check TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in .env");
    return res.status(500).json({ error: "Server not set up, please try WhatsApp." });
  }
  try {
    if (dbReady) await Msg.create(d);
    if (mailer) mailer.sendMail({
      from: process.env.SMTP_USER, to: process.env.NOTIFY_EMAIL || process.env.SMTP_USER,
      subject: "New enquiry from " + d.name,
      text: `${d.service}\nBudget: ${d.budget}\nContact: ${d.contact}\n\n${d.msg}`
    }).catch(console.error);
    if (tgOn) tg(d).catch(console.error); // alert on your phone; never blocks the reply
    res.json({ ok: true });
  } catch (e) { console.error(e); res.status(500).json({ error: "Server error, please try WhatsApp." }); }
});

if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => { dbReady = true; console.log("MongoDB connected"); })
    .catch(e => console.error("MongoDB failed, running without it:", e.message));
} else console.log("No MONGODB_URI: messages are not saved, only alerts are sent.");

app.listen(process.env.PORT || 5000, () => console.log("API running. Alerts on:", { telegram: tgOn, email: !!mailer, database: !!process.env.MONGODB_URI }));