const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// =========================
// Register
// =========================
exports.register = async (req, res) => {
    try {
        const {
            full_name,
            email,
            password,
            department,
            phone,
            role
        } = req.body;

        if (!full_name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields"
            });
        }

        // Check existing user
        db.query(
            "SELECT * FROM users WHERE email=?",
            [email],
            async (err, result) => {

                if (err)
                    return res.status(500).json(err);

                if (result.length > 0) {
                    return res.status(400).json({
                        success: false,
                        message: "Email already exists"
                    });
                }

                const hashedPassword = await bcrypt.hash(password, 10);

                db.query(
                    `INSERT INTO users
                    (full_name,email,password,department,phone,role)
                    VALUES (?,?,?,?,?,?)`,
                    [
                        full_name,
                        email,
                        hashedPassword,
                        department || "",
                        phone || "",
                        role || "student"
                    ],
                    (err) => {

                        if (err)
                            return res.status(500).json(err);

                        res.status(201).json({
                            success: true,
                            message: "Registration Successful"
                        });
                    }
                );
            }
        );

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


// =========================
// Login
// =========================
exports.login = (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Email and Password required"
        });
    }

    db.query(
        "SELECT * FROM users WHERE email=?",
        [email],
        async (err, result) => {

            if (err)
                return res.status(500).json(err);

            if (result.length == 0) {
                return res.status(404).json({
                    success: false,
                    message: "User not found"
                });
            }

            const user = result[0];
            console.log("Password from request:", password);
            console.log("Password hash from DB:", user.password);
            const match = await bcrypt.compare(password, user.password);

            if (!match) {

                return res.status(401).json({
                    success: false,
                    message: "Invalid Password"
                });

            }

            const token = jwt.sign(

                {
                    id: user.id,
                    email: user.email,
                    role: user.role
                },

                process.env.JWT_SECRET,

                {
                    expiresIn: "7d"
                }

            );

            res.json({

                success: true,
                message: "Login Successful",

                token,

                user: {

                    id: user.id,
                    full_name: user.full_name,
                    email: user.email,
                    role: user.role,
                    department: user.department

                }

            });

        }

    );

};