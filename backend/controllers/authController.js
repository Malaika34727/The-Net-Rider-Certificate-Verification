
const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Admin Registration
const registerAdmin = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: 'Password must be at least 8 characters'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = `
            INSERT INTO admins (username, email, password_hash)
            VALUES (?, ?, ?)
        `;

        db.query(
            sql,
            [username, email, hashedPassword],
            (err, result) => {
                if (err) {
                    if (err.code === 'ER_DUP_ENTRY') {
                        return res.status(409).json({
                            message: 'Email already exists'
                        });
                    }

                    return res.status(500).json({
                        message: 'Admin registration failed'
                    });
                }

                res.status(201).json({
                    message: 'Admin registered successfully',
                    adminId: result.insertId
                });
            }
        );

    } catch (error) {
        res.status(500).json({
            message: 'Server error during registration'
        });
    }
};

// Admin Login
const loginAdmin = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: 'Email and password are required'
        });
    }

    const sql = 'SELECT * FROM admins WHERE email = ?';

    db.query(sql, [email], async (err, results) => {
        if (err) {
            return res.status(500).json({
                message: 'Database error'
            });
        }

        if (results.length === 0) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        try {
            const admin = results[0];

            const isMatch = await bcrypt.compare(
                password,
                admin.password_hash
            );

            if (!isMatch) {
                return res.status(401).json({
                    message: 'Invalid email or password'
                });
            }

            const token = jwt.sign(
                {
                    adminId: admin.admin_id,
                    email: admin.email
                },
                process.env.JWT_SECRET,
                { expiresIn: '1d' }
            );

            res.status(200).json({
                message: 'Login successful',
                token,
                admin: {
                    adminId: admin.admin_id,
                    username: admin.username,
                    email: admin.email
                }
            });

        } catch (error) {
            res.status(500).json({
                message: 'Login failed'
            });
        }
    });
};

module.exports = {
    registerAdmin,
    loginAdmin
};
