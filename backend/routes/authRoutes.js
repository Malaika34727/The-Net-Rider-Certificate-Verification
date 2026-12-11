
const express = require("express");
const router = express.Router();

const {
    registerAdmin,
    loginAdmin,
    updateAdminAccount
} = require("../controllers/authController");

const verifyToken = require("../middleware/authMiddleware");

router.post("/register", registerAdmin);
router.post("/login", loginAdmin);
router.put("/update-account", verifyToken, updateAdminAccount);

module.exports = router;
