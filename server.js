
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static uploads
app.use("/uploads", express.static("uploads"));

// Authentication routes
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

// Item routes
const itemRoutes = require("./routes/itemRoutes");
app.use("/api/items", itemRoutes);

// Matching routes
const matchingRoutes = require("./routes/matchingRoutes");
app.use("/api/matches", matchingRoutes);

// Home route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "FindIt Backend API is Running Successfully"
  });
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Server is healthy"
  });
});

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`FindIt Server running on port ${PORT}`);
  });
};

startServer();
