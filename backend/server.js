// ========================================
// ResolveX - Main Server
// ========================================

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

// Database Connection
const db = require("./config/db");

// ========================================
// Middleware
// ========================================

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// Static folder for uploaded files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ========================================
// Routes
// ========================================

const authRoutes = require("./routes/authRoutes");
const complaintRoutes = require("./routes/complaintRoutes");
const userRoutes = require("./routes/userRoutes");
const departmentRoutes = require("./routes/departmentRoutes");
const reportRoutes = require("./routes/reportRoutes");
const adminRoutes = require("./routes/adminRoutes");
// API Routes

app.use("/api/auth", authRoutes);

app.use("/api/complaints", complaintRoutes);

app.use("/api/users", userRoutes);

app.use("/api/departments", departmentRoutes);

app.use("/api/reports", reportRoutes);

app.use("/api/admin", adminRoutes);
// ========================================
// Home Route
// ========================================

app.get("/", (req, res) => {

    res.json({
        success: true,
        message: "🚀 ResolveX Backend is Running Successfully"
    });

});

// ========================================
// 404 Handler
// ========================================

app.use((req, res) => {

    res.status(404).json({

        success: false,

        message: "Route Not Found"

    });

});

// ========================================
// Global Error Handler
// ========================================

app.use((err, req, res, next) => {

    console.error(err.stack);

    res.status(500).json({

        success: false,

        message: "Internal Server Error"

    });

});

// ========================================
// Start Server
// ========================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log("====================================");

    console.log(`🚀 ResolveX Server Running`);

    console.log(`🌐 http://localhost:${PORT}`);

    console.log("====================================");

});