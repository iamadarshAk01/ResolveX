const express = require("express");

const router = express.Router();

const complaintController = require("../controllers/complaintController");
const { verifyToken } = require("../middleware/authMiddleware");

router.post(
    "/",
    verifyToken,
    complaintController.createComplaint
);

router.get(
    "/",
    verifyToken,
    complaintController.getMyComplaints
);

module.exports = router;