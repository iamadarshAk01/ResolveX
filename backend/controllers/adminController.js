const db = require("../config/db");

// =======================================
// Get All Complaints
// =======================================
exports.getAllComplaints = (req, res) => {

    const sql = `
        SELECT
            complaints.*,
            users.full_name
        FROM complaints
        JOIN users
        ON complaints.student_id = users.id
        ORDER BY complaints.created_at DESC
    `;

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error",
                error: err
            });
        }

        res.json({
            success: true,
            count: results.length,
            complaints: results
        });

    });

};

// =======================================
// Get Complaint By ID
// =======================================
exports.getComplaintById = (req, res) => {

    const { id } = req.params;

    const sql = `
        SELECT
            complaints.*,
            users.full_name
        FROM complaints
        JOIN users
        ON complaints.student_id = users.id
        WHERE complaints.id = ?
    `;

    db.query(sql, [id], (err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error",
                error: err
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Complaint Not Found"
            });
        }

        res.json({
            success: true,
            complaint: results[0]
        });

    });

};

// =======================================
// Update Complaint
// =======================================
// =======================================
// Update Complaint
// =======================================
exports.updateComplaint = (req, res) => {

    const { id } = req.params;
    const { status } = req.body;

    const sql = `
        UPDATE complaints
        SET status = ?
        WHERE id = ?
    `;

    db.query(sql, [status, id], (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error",
                error: err
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Complaint Not Found"
            });
        }

        res.json({
            success: true,
            message: "Complaint Updated Successfully"
        });

    });

};

// =======================================
// Delete Complaint
// =======================================
exports.deleteComplaint = (req, res) => {

    const { id } = req.params;

    const sql = `
        DELETE FROM complaints
        WHERE id = ?
    `;

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error",
                error: err
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Complaint Not Found"
            });
        }

        res.json({
            success: true,
            message: "Complaint Deleted Successfully"
        });

    });

};
// =======================================
// Dashboard Statistics
// =======================================
exports.getDashboardStats = (req, res) => {

   const sql = `
    SELECT
        COUNT(*) AS totalComplaints,
        COALESCE(SUM(status = 'Pending'), 0) AS pending,
        COALESCE(SUM(status = 'In Progress'), 0) AS inProgress,
        COALESCE(SUM(status = 'Resolved'), 0) AS resolved
    FROM complaints
`;
    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error",
                error: err
            });
        }

        res.json({
            success: true,
            stats: results[0]
        });

    });

};