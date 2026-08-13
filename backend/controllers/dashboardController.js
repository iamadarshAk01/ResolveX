// =======================================
// Dashboard Statistics
// =======================================
exports.getDashboardStats = (req, res) => {

    const sql = `
        SELECT
            COUNT(*) AS totalComplaints,
            SUM(status='Pending') AS pending,
            SUM(status='Under Review') AS underReview,
            SUM(status='Resolved') AS resolved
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