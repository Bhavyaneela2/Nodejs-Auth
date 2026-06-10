const express = require("express");
const app = express();
const authRouter = require("./routes/authRouter");

// ✅ Must be BEFORE routes
app.use(express.json());          // parses JSON body
app.use(express.urlencoded({ extended: true })); // parses form data

// Routes AFTER middleware
app.use("/auth", authRouter);

// Global error handler - always LAST
app.use((err, req, res, next) => {
    console.log("Error:", err.message);
    res.status(500).json({
        status: "failed ❌",
        errmsg: err.message
    });
});

module.exports = app;