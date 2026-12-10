
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./db");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Student Management API is running!");
});

// Temporary test route
app.get("/test", (req, res) => {
    res.send("Test route working!");
});

// Student APIs
app.use("/api/students", studentRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
