
const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const createToken = (admin) => {
    return jwt.sign(
        {
            adminId: admin.admin_id,
            email: admin.email,
            tokenVersion: admin.token_version
        },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );
};

// FIRST ADMIN REGISTRATION
const registerAdmin = async (req, res) => {
    try {
        const { username, email, password, confirmPassword } = req.body;

        if (!username || !email || !password || !confirmPassword) {
            return res.status(400).json({
                message: "Please fill in all fields."
            });
        }

        const cleanEmail = email.trim().toLowerCase();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
            return res.status(400).json({ message: "Enter a valid Gmail address." });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters."
            });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
                message: "Passwords do not match."
            });
        }

        // Only one initial admin account is allowed.
        db.query(
            "SELECT admin_id, setup_completed FROM admins ORDER BY admin_id ASC",
            async (err, admins) => {
                if (err) {
                    return res.status(500).json({ message: "Database error." });
                }

                if (admins.length > 1) {
                    return res.status(409).json({
                        message: "Multiple admin records exist. Contact the developer."
                    });
                }

                if (admins.length === 1 && admins[0].setup_completed === 1) {
                    return res.status(403).json({
                        message: "An admin account already exists. Please log in."
                    });
                }

                try {
                    const hashedPassword = await bcrypt.hash(password, 10);

                    if (admins.length === 1) {
                        // Convert the existing placeholder admin into the institute admin.
                        db.query(
                            `UPDATE admins
                             SET username = ?, email = ?, password_hash = ?,
                                 setup_completed = 1, token_version = token_version + 1
                             WHERE admin_id = ? AND setup_completed = 0`,
                            [username.trim(), cleanEmail, hashedPassword, admins[0].admin_id],
                            (updateErr, result) => {
                                if (updateErr) {
                                    if (updateErr.code === "ER_DUP_ENTRY") {
                                        return res.status(409).json({
                                            message: "This email is already in use."
                                        });
                                    }
                                    return res.status(500).json({
                                        message: "Account creation failed."
                                    });
                                }

                                if (result.affectedRows !== 1) {
                                    return res.status(403).json({
                                        message: "Admin setup has already been completed."
                                    });
                                }

                                finishRegistration(admins[0].admin_id, res);
                            }
                        );
                    } else {
                        db.query(
                            `INSERT INTO admins
                             (username, email, password_hash, setup_completed, token_version)
                             VALUES (?, ?, ?, 1, 0)`,
                            [username.trim(), cleanEmail, hashedPassword],
                            (insertErr, result) => {
                                if (insertErr) {
                                    if (insertErr.code === "ER_DUP_ENTRY") {
                                        return res.status(409).json({
                                            message: "This email is already in use."
                                        });
                                    }
                                    return res.status(500).json({
                                        message: "Account creation failed."
                                    });
                                }

                                finishRegistration(result.insertId, res);
                            }
                        );
                    }
                } catch (hashError) {
                    return res.status(500).json({
                        message: "Could not secure the password."
                    });
                }
            }
        );
    } catch (error) {
        return res.status(500).json({ message: "Server error." });
    }
};

const finishRegistration = (adminId, res) => {
    db.query(
        "SELECT admin_id, username, email, token_version FROM admins WHERE admin_id = ?",
        [adminId],
        (err, results) => {
            if (err || results.length === 0) {
                return res.status(500).json({
                    message: "Account created, but login could not be completed. Please log in."
                });
            }

            const admin = results[0];

            res.status(201).json({
                message: "Admin account created successfully.",
                token: createToken(admin),
                admin: {
                    adminId: admin.admin_id,
                    username: admin.username,
                    email: admin.email
                }
            });
        }
    );
};

// ADMIN LOGIN
const loginAdmin = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Email and password are required."
        });
    }

    db.query(
        "SELECT * FROM admins WHERE email = ? AND setup_completed = 1",
        [email.trim().toLowerCase()],
        async (err, results) => {
            if (err) {
                return res.status(500).json({ message: "Database error." });
            }

            if (results.length === 0) {
                return res.status(401).json({
                    message: "Invalid email or password."
                });
            }

            try {
                const admin = results[0];
                const isMatch = await bcrypt.compare(password, admin.password_hash);

                if (!isMatch) {
                    return res.status(401).json({
                        message: "Invalid email or password."
                    });
                }

                res.status(200).json({
                    message: "Login successful.",
                    token: createToken(admin),
                    admin: {
                        adminId: admin.admin_id,
                        username: admin.username,
                        email: admin.email
                    }
                });
            } catch (error) {
                return res.status(500).json({ message: "Login failed." });
            }
        }
    );
};

// UPDATE ADMIN EMAIL / PASSWORD
const updateAdminAccount = async (req, res) => {
    const { email, currentPassword, newPassword } = req.body;
    const adminId = req.admin.adminId;

    if (!email || !currentPassword) {
        return res.status(400).json({
            message: "Email and current password are required."
        });
    }

    if (newPassword && newPassword.length < 8) {
        return res.status(400).json({
            message: "New password must be at least 8 characters."
        });
    }

    db.query(
        "SELECT * FROM admins WHERE admin_id = ? AND setup_completed = 1",
        [adminId],
        async (err, results) => {
            if (err || results.length === 0) {
                return res.status(404).json({ message: "Admin account not found." });
            }

            try {
                const admin = results[0];
                const isMatch = await bcrypt.compare(
                    currentPassword,
                    admin.password_hash
                );

                if (!isMatch) {
                    return res.status(401).json({
                        message: "Current password is incorrect."
                    });
                }

                const cleanEmail = email.trim().toLowerCase();

                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
                    return res.status(400).json({ message: "Enter a valid email." });
                }

                const newHash = newPassword
                    ? await bcrypt.hash(newPassword, 10)
                    : admin.password_hash;

                db.query(
                    `UPDATE admins
                     SET email = ?, password_hash = ?,
                         token_version = token_version + 1
                     WHERE admin_id = ?`,
                    [cleanEmail, newHash, adminId],
                    (updateErr, result) => {
                        if (updateErr) {
                            if (updateErr.code === "ER_DUP_ENTRY") {
                                return res.status(409).json({
                                    message: "This email is already in use."
                                });
                            }
                            return res.status(500).json({
                                message: "Account update failed."
                            });
                        }

                        db.query(
                            "SELECT admin_id, username, email, token_version FROM admins WHERE admin_id = ?",
                            [adminId],
                            (readErr, updatedRows) => {
                                if (readErr || updatedRows.length === 0) {
                                    return res.status(500).json({
                                        message: "Account updated. Please log in again."
                                    });
                                }

                                const updatedAdmin = updatedRows[0];

                                return res.json({
                                    message: "Account updated successfully.",
                                    token: createToken(updatedAdmin),
                                    admin: {
                                        adminId: updatedAdmin.admin_id,
                                        username: updatedAdmin.username,
                                        email: updatedAdmin.email
                                    }
                                });
                            }
                        );
                    }
                );
            } catch (error) {
                return res.status(500).json({
                    message: "Account update failed."
                });
            }
        }
    );
};

module.exports = {
    registerAdmin,
    loginAdmin,
    updateAdminAccount
};
