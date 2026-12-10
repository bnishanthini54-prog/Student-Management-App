const express = require("express");
const router = express.Router();
const db = require("../db");

// API 1: Register a new student
router.post("/", (req, res) => {
    console.log("POST ROUTE RUNNING");
    console.log("Received student data:", req.body);

    const {
        name,
        registerNo,
        email,
        department,
        year,
        phone
    } = req.body;

    // Validate required fields before running SQL
    if (!name || !registerNo || !email || !department || !year || !phone) {
        return res.status(400).json({
            message: "All fields including registerNo are required",
            received: req.body
        });
    }

    const sql = `
        INSERT INTO students
        (name, registerNo, email, department, year, phone)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [name, registerNo, email, department, year, phone],
        (err, result) => {
            if (err) {
                console.log("Database Error:", err.message);
                return res.status(500).json({
                    message: "Student registration failed",
                    error: err.message
                });
            }

            console.log("Student registered successfully!");
            res.status(201).json({
                message: "Student registered successfully!",
                studentId: result.insertId
            });
        }
    );
});

// API 2: Retrieve all students
router.get("/", (req, res) => {
    const sql = "SELECT * FROM students";

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Unable to retrieve students",
                error: err.message
            });
        }

        res.json(result);
    });
});

// API 3: Update student details
router.put("/:id", (req, res) => {
    const {
        name,
        registerNo,
        email,
        department,
        year,
        phone
    } = req.body;

    const { id } = req.params;

    const sql = `
        UPDATE students
        SET name = ?, registerNo = ?, email = ?,
            department = ?, year = ?, phone = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [name, registerNo, email, department, year, phone, id],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    message: "Student update failed",
                    error: err.message
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Student not found"
                });
            }

            res.json({
                message: "Student updated successfully!"
            });
        }
    );
});

// API 4: Delete student
router.delete("/:id", (req, res) => {
    const { id } = req.params;
    const sql = "DELETE FROM students WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Student deletion failed",
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student deleted successfully!"
        });
    });
});

module.exports = router;
