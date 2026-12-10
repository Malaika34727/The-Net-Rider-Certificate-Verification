
const express = require('express');
const router = express.Router();

// Controllers
const {
    addCertificate,
    getAllCertificates,
    getCertificateById,
    updateCertificate,
    deleteCertificate,
    verifyCertificate
} = require('../controllers/certificateController');

// Authentication Middleware
const verifyToken = require('../middleware/authMiddleware');

// PUBLIC ROUTE (No Login Required)
router.get('/verify/:certificate_id', verifyCertificate);

// ADMIN ROUTES (Login Required)
router.post('/', verifyToken, addCertificate);

router.get('/', verifyToken, getAllCertificates);

router.get('/:id', verifyToken, getCertificateById);

router.put('/:id', verifyToken, updateCertificate);

router.delete('/:id', verifyToken, deleteCertificate);

module.exports = router;
