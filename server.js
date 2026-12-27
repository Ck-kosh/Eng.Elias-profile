const express = require("express");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const { put, list } = require("@vercel/blob");

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || "kosh-deployment-secret-change-me";
const ADMIN_USER = process.env.ADMIN_USER || "kosh";
const ADMIN_PASS = process.env.ADMIN_PASS || "Kosh.12";

const blobToken = process.env.BLOB_READ_WRITE_TOKEN;
const root = __dirname;
const sourceDataFile = path.join(root, "data", "site.json");
const dataFile = sourceDataFile;
const uploadsDir = path.join(root, "uploads");
fs.mkdirSync(uploadsDir, { recursive: true });

if (process.env.VERCEL && !fs.existsSync(dataFile)) {
  fs.copyFileSync(sourceDataFile, dataFile);
}

app.use(express.json({ limit: "25mb" }));
app.use("/uploads", express.static(uploadsDir));
app.use("/css", express.static(path.join(root, "css")));
app.use("/js", express.static(path.join(root, "js")));
app.use("/assets", express.static(path.join(root, "assets")));
app.use(express.static(root, { extensions: ["html"] }));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => cb(null, /^image\/(jpeg|png|webp|gif)$/.test(file.mimetype))
});

async function readData() {
  if (blobToken) {
    const { blobs } = await list({ token: blobToken, prefix: "kosh-site-data.json", limit: 1 });
    if (blobs[0]) {
      const response = await fetch(blobs[0].downloadUrl);
      if (response.ok) return await response.json();
    }
  }
  return JSON.parse(fs.readFileSync(dataFile, "utf8"));
}
async function writeData(data) {
  if (blobToken) {
    await put("kosh-site-data.json", JSON.stringify(data, null, 2), {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
      token: blobToken
    });
  } else {
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2), "utf8");
  }
}
function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  try {
    jwt.verify(token, JWT_SECRET);
    next();
  } catch (_error) {
    res.status(401).json({ error: "Unauthorized" });
  }
}

app.get("/api/data", async (_req, res) => {
  try { res.json(await readData()); }
  catch (error) { res.status(500).json({ error: "Could not load site data" }); }
});

app.post("/api/auth/login", (req, res) => {
  const username = String(req.body.username || "").trim();
  const password = String(req.body.password || "");
  if (username !== ADMIN_USER || password !== ADMIN_PASS) {
    return res.status(401).json({ error: "Invalid username or password" });
  }
  const token = jwt.sign({ role: "admin", username }, JWT_SECRET, { expiresIn: "12h" });
  res.json({ token });
});

app.put("/api/data", requireAuth, async (req, res) => {
  if (!req.body || typeof req.body !== "object") return res.status(400).json({ error: "Invalid data" });
  try {
    await writeData(req.body);
    res.json({ ok: true, persistent: Boolean(blobToken) });
  } catch (error) { res.status(500).json({ error: "Could not save site data" }); }
});

app.post("/api/upload", requireAuth, upload.single("image"), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "Please choose a valid JPG, PNG, WEBP or GIF image" });
  try {
    if (blobToken) {
      const safeName = req.file.originalname.replace(/[^a-zA-Z0-9._-]/g, "-").toLowerCase();
      const blob = await put(`uploads/${Date.now()}-${safeName}`, req.file.buffer, {
        access: "public",
        addRandomSuffix: false,
        contentType: req.file.mimetype,
        token: blobToken
      });
      res.json({ url: blob.url });
    } else {
      const safeName = `${Date.now()}-${req.file.originalname.replace(/[^a-zA-Z0-9._-]/g, "-").toLowerCase()}`;
      fs.writeFileSync(path.join(uploadsDir, safeName), req.file.buffer);
      res.json({ url: `/uploads/${safeName}` });
    }
  } catch (error) { res.status(500).json({ error: "Could not upload image" }); }
});

app.get(["/", "/index.html"], (_req, res) => res.sendFile(path.join(root, "index.html")));
app.get(["/admin", "/admin/", "/admin.html"], (_req, res) => res.sendFile(path.join(root, "admin.html")));

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Kosh profile is running at http://localhost:${PORT}`);
});
