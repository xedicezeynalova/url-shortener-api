const express = require("express");
const database = require("./database/database");

const urlRoutes = require("./routes/urlRoutes");

const app = express();

// JSON request-ləri qəbul edir
app.use(express.json());

// Ana səhifə
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to URL Shortener API 🚀"
    });
});

// Health Check
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "URL Shortener API is running"
    });
});

// Bütün route-lar
app.use("/", urlRoutes);

// Database qoşulur və server işə düşür
database.connectDatabase().then(() => {

    app.listen(3000, () => {
        console.log("Database connected.");
        console.log("Server is running on http://localhost:3000");
    });

}).catch((error) => {

    console.error("Database connection failed:", error);

});