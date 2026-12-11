
const jwt = require("jsonwebtoken");
const db = require("../config/db");

const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Access denied. Please log in."
        });
    }

    try {
        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        db.query(
            `SELECT admin_id FROM admins
             WHERE admin_id = ? AND token_version = ? AND setup_completed = 1`,
            [decoded.adminId, decoded.tokenVersion],
            (err, results) => {
                if (err) {
                    return res.status(500).json({ message: "Database error." });
                }

                if (results.length === 0) {
                    return res.status(401).json({
                        message: "Session expired. Please log in again."
                    });
                }

                req.admin = decoded;
                next();
            }
        );
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token."
        });
    }
};

module.exports = verifyToken;
