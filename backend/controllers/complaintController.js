const db = require("../config/db");

// ============================
// Create Complaint
// ============================
exports.createComplaint = (req, res) => {

    const {
        title,
        description,
        category,
        priority,
        department
    } = req.body;

    if (!title || !description) {
        return res.status(400).json({
            success: false,
            message: "Title and Description are required"
        });
    }

    const student_id = req.user.id;

    const sql = `
        INSERT INTO complaints
        (
            title,
            description,
            category,
            priority,
            department,
            status,
            student_id
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            title,
            description,
            category || "",
            priority || "Medium",
            department || "",
            "Pending",
            student_id
        ],
        (err, result) => {

            if (err) {
                console.error(err);

                return res.status(500).json({
                    success: false,
                    message: "Database Error",
                    error: err.message
                });
            }

            res.status(201).json({
                success: true,
                message: "Complaint Submitted Successfully",
                complaintId: result.insertId
            });

        }
    );

};

// ============================
// Get Logged-in User Complaints
// ============================
exports.getMyComplaints = (req, res) => {

    const student_id = req.user.id;

    db.query(
        "SELECT * FROM complaints WHERE student_id=? ORDER BY created_at DESC",
        [student_id],
        (err, results) => {

            if (err) {
                console.error(err);

                return res.status(500).json({
                    success: false,
                    message: "Database Error",
                    error: err.message
                });
            }

            res.json({
                success: true,
                count: results.length,
                complaints: results
            });

        }
    );

};