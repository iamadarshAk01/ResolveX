const db = require("../config/db");

// ==============================
// Get All Departments
// ==============================
exports.getAllDepartments = (req, res) => {

    const sql = "SELECT * FROM departments ORDER BY id DESC";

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
            departments: results
        });

    });

};

// ==============================
// Get Department By ID
// ==============================
exports.getDepartmentById = (req, res) => {

    const { id } = req.params;

    db.query(
        "SELECT * FROM departments WHERE id=?",
        [id],
        (err, results) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Database Error"
                });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Department Not Found"
                });
            }

            res.json({
                success: true,
                department: results[0]
            });

        }
    );

};

// ==============================
// Add Department
// ==============================
exports.createDepartment = (req, res) => {

    const {
        department_name,
        hod_name,
        email,
        phone
    } = req.body;

    const sql = `
        INSERT INTO departments
        (department_name, hod_name, email, phone)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [department_name, hod_name, email, phone],
        (err) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Database Error",
                    error: err
                });
            }

            res.json({
                success: true,
                message: "Department Added Successfully"
            });

        }
    );

};

// ==============================
// Update Department
// ==============================
exports.updateDepartment = (req, res) => {

    const { id } = req.params;

    const {
        department_name,
        hod_name,
        email,
        phone
    } = req.body;

    const sql = `
        UPDATE departments
        SET
            department_name=?,
            hod_name=?,
            email=?,
            phone=?
        WHERE id=?
    `;

    db.query(
        sql,
        [department_name, hod_name, email, phone, id],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Database Error"
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Department Not Found"
                });
            }

            res.json({
                success: true,
                message: "Department Updated Successfully"
            });

        }
    );

};

// ==============================
// Delete Department
// ==============================
exports.deleteDepartment = (req, res) => {

    const { id } = req.params;

    db.query(
        "DELETE FROM departments WHERE id=?",
        [id],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Database Error"
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Department Not Found"
                });
            }

            res.json({
                success: true,
                message: "Department Deleted Successfully"
            });

        }
    );

};