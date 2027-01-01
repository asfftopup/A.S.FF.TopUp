
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const admin = require("firebase-admin");

const app = express();
const PORT = process.env.PORT || 3000;

// Basic security
app.use(helmet());
app.use(express.json({ limit: "100kb" }));

// Allow only configured website origins
const allowedOrigins = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error("Origin not allowed"));
  },
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use("/api", rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: true,
  legacyHeaders: false
}));

// Initialize Firebase Admin SDK from Render environment variable
function getFirebaseAuth() {
  if (!admin.apps.length) {
    const raw = process.env.FIREBASE_SERVICE_ACCOUNT;

    if (!raw) {
      throw new Error("Firebase service account is not configured");
    }

    const serviceAccount = JSON.parse(raw);

    if (serviceAccount.private_key) {
      serviceAccount.private_key =
        serviceAccount.private_key.replace(/\\n/g, "\n");
    }

    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
  }

  return admin.auth();
}

// Verify Firebase Authentication token
async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ")
      ? header.slice(7)
      : "";

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication required"
      });
    }

    const decoded = await getFirebaseAuth().verifyIdToken(token);

    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired login"
    });
  }
}

// Verify Super Admin UID
function requireSuperAdmin(req, res, next) {
  const adminUid = process.env.SUPER_ADMIN_UID;

  if (!adminUid) {
    return res.status(503).json({
      success: false,
      message: "Super Admin is not configured"
    });
  }

  if (!req.user || req.user.uid !== adminUid) {
    return res.status(403).json({
      success: false,
      message: "Super Admin access required"
    });
  }

  next();
}

// Health check
app.get("/health", (req, res) => {
  res.json({
    success: true,
    service: "A.S FF TopUp Backend",
    status: "running"
  });
});

// Check logged-in Firebase user
app.get("/api/me", requireAuth, (req, res) => {
  res.json({
    success: true,
    uid: req.user.uid,
    email: req.user.email || null
  });
});

// Check Super Admin access
app.get(
  "/api/admin/check",
  requireAuth,
  requireSuperAdmin,
  (req, res) => {
    res.json({
      success: true,
      message: "Super Admin verified"
    });
  }
);

// Unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found"
  });
});

// Error handler
app.use((error, req, res, next) => {
  console.error("Backend error:", error.message);

  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});

app.listen(PORT, () => {
  console.log(`A.S FF TopUp Backend running on port ${PORT}`);
});
