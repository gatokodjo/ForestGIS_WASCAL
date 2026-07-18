const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

// =====================================
// Middleware
// =====================================

app.use(cors({
    origin: [
        "http://localhost:5173",
        "http://localhost:5174"
    ],
    credentials: true
}));

app.use(express.json());

// =====================================
// Static folders
// =====================================

// Uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Public folder (optional)
app.use(express.static(path.join(__dirname, "../public")));

// =====================================
// API Routes
// =====================================

app.use("/auth", require("./routes/auth"));

app.use("/forests", require("./routes/forests"));

app.use("/upload", require("./routes/upload"));

// =====================================
// Root Route
// =====================================

app.get("/", (req, res) => {

    res.json({
        application: "ForestGIS WASCAL",
        version: "1.0",
        status: "Running"
    });

});

// =====================================
// 404 Handler
// =====================================

app.use((req, res) => {

    res.status(404).json({
        success: false,
        message: "Route not found"
    });

});

// =====================================
// Global Error Handler
// =====================================

app.use((err, req, res, next) => {

    console.error(err);

    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });

});

// =====================================
// Start Server
// =====================================

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log(`🚀 ForestGIS Backend running on http://localhost:${PORT}`);

});