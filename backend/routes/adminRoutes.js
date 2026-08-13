const express = require("express");
const router = express.Router();

const {
    getDashboardStats,
    getAllComplaints,
    getComplaintById,
    updateComplaint,
    deleteComplaint
} = require("../controllers/adminController");

// Dashboard
router.get("/dashboard", getDashboardStats);

// Complaints
router.get("/complaints", getAllComplaints);
router.get("/complaints/:id", getComplaintById);
router.put("/complaints/:id", updateComplaint);
router.delete("/complaints/:id", deleteComplaint);

module.exports = router;