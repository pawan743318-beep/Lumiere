require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");

const app = express();

const fs = require("fs");

console.log("Uploads path:", path.join(__dirname, "uploads"));

try {
  console.log(
    "Uploads files:",
    fs.readdirSync(path.join(__dirname, "uploads"))
  );
} catch (error) {
  console.log("Uploads folder error:", error.message);
}

// ==============================
// Middleware
// ==============================

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://lumiere-frontend-sqgx.onrender.com",
    ],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==============================
// Static uploads
// ==============================

app.use(
  "/uploads",
  express.static(
    path.join(__dirname, "uploads")
  )
);

// ==============================
// Test route
// ==============================

app.get("/", (req, res) => {
  res.json({
    message: "Lumiere Hotel Backend is running!",
  });
});

// ==============================
// API Routes
// ==============================

app.use(
  "/api/auth",
  require("./routes/authRoutes")
);

app.use(
  "/api/rooms",
  require("./routes/roomRoutes")
);

app.use(
  "/api/bookings",
  require("./routes/bookingRoutes")
);

app.use(
  "/api/contact",
  require("./routes/contactRoutes")
);

// ==============================
// Server
// ==============================

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(
        `Backend running on port ${PORT}`
      );
    });
  } catch (error) {
    console.error(
      "Server startup failed:",
      error.message
    );

    process.exit(1);
  }
};

startServer();