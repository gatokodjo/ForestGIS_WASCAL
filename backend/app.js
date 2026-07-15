const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

// =============================
// Middleware
// =============================

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());

// Serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Serve public files (if still needed)
app.use(express.static(path.join(__dirname, "../public")));

// =============================
// Routes
// =============================

//app.use("/auth", require("./routes/auth"));
app.use("/forests", require("./routes/forests"));

// =============================
// Root Route
// =============================

app.get("/", (req, res) => {
    res.json({
        application: "ForestGIS WASCAL",
        version: "1.0",
        status: "Running"
    });
});

// =============================
// Start Server
// =============================

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`🚀 ForestGIS Backend running on http://localhost:${PORT}`);
});