const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const { verifyToken } = require("../middleware/authMiddleware");

router.post("/register", authController.register);
router.post("/login", authController.login);

// Protected test route
router.get("/profile", verifyToken, (req, res) => {

    res.json({
        success: true,
        message: "Welcome! Token verified.",
        user: req.user
    });

});

module.exports = router;