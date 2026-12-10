
const db = require('../config/db');

// ADD CERTIFICATE (POST)
const addCertificate = (req, res) => {
    const {
        certificate_id,
        student_name,
        course_name,
        issue_date,
        expiry_date,
        status
    } = req.body;

    if (!certificate_id || !student_name || !course_name || !issue_date) {
        return res.status(400).json({
            message: 'Required fields are missing'
        });
    }

    const sql = `
        INSERT INTO certificates
        (certificate_id, student_name, course_name, issue_date, expiry_date, status)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            certificate_id,
            student_name,
            course_name,
            issue_date,
            expiry_date || null,
            status || 'Active'
        ],
        (err, result) => {
            if (err) {
                if (err.code === 'ER_DUP_ENTRY') {
                    return res.status(409).json({
                        message: 'Certificate ID already exists'
                    });
                }

                return res.status(500).json({
                    message: 'Failed to add certificate'
                });
            }

            res.status(201).json({
                message: 'Certificate added successfully',
                certificateId: result.insertId
            });
        }
    );
};

// GET ALL CERTIFICATES (GET)
const getAllCertificates = (req, res) => {
    const sql = 'SELECT * FROM certificates ORDER BY id DESC';

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({
                message: 'Failed to fetch certificates'
            });
        }

        res.status(200).json({
            message: 'Certificates fetched successfully',
            totalCertificates: results.length,
            certificates: results
        });
    });
};

// GET SINGLE CERTIFICATE (GET)
const getCertificateById = (req, res) => {
    const { id } = req.params;

    const sql = 'SELECT * FROM certificates WHERE id = ?';

    db.query(sql, [id], (err, results) => {
        if (err) {
            return res.status(500).json({
                message: 'Database error'
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: 'Certificate not found'
            });
        }

        res.status(200).json({
            message: 'Certificate fetched successfully',
            certificate: results[0]
        });
    });
};

// UPDATE CERTIFICATE (PUT)
const updateCertificate = (req, res) => {
    const { id } = req.params;

    const {
        certificate_id,
        student_name,
        course_name,
        issue_date,
        expiry_date,
        status
    } = req.body;

    if (!certificate_id || !student_name || !course_name || !issue_date) {
        return res.status(400).json({
            message: 'Required fields are missing'
        });
    }

    const sql = `
        UPDATE certificates
        SET certificate_id = ?,
            student_name = ?,
            course_name = ?,
            issue_date = ?,
            expiry_date = ?,
            status = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [
            certificate_id,
            student_name,
            course_name,
            issue_date,
            expiry_date || null,
            status || 'Active',
            id
        ],
        (err, result) => {
            if (err) {
                if (err.code === 'ER_DUP_ENTRY') {
                    return res.status(409).json({
                        message: 'Certificate ID already exists'
                    });
                }

                return res.status(500).json({
                    message: 'Failed to update certificate'
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: 'Certificate not found'
                });
            }

            res.status(200).json({
                message: 'Certificate updated successfully'
            });
        }
    );
};

// DELETE CERTIFICATE (DELETE)
const deleteCertificate = (req, res) => {
    const { id } = req.params;

    const sql = 'DELETE FROM certificates WHERE id = ?';

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: 'Failed to delete certificate'
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Certificate not found'
            });
        }

        res.status(200).json({
            message: 'Certificate deleted successfully'
        });
    });
};

// PUBLIC CERTIFICATE VERIFICATION
const verifyCertificate = (req, res) => {
    const { certificate_id } = req.params;

    const sql = `
        SELECT certificate_id, student_name, course_name,
               issue_date, expiry_date, status
        FROM certificates
        WHERE certificate_id = ?
    `;

    db.query(sql, [certificate_id], (err, results) => {
        if (err) {
            return res.status(500).json({
                message: 'Database error'
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                valid: false,
                message: 'Certificate not found. Invalid certificate.'
            });
        }

        const certificate = results[0];

        if (certificate.status !== 'Active') {
            return res.status(200).json({
                valid: false,
                message: 'This certificate has been revoked.'
            });
        }

        if (
            certificate.expiry_date &&
            new Date(certificate.expiry_date).getTime() <
            new Date().setHours(0, 0, 0, 0)
        ) {
            return res.status(200).json({
                valid: false,
                message: 'This certificate has expired.'
            });
        }

        res.status(200).json({
            valid: true,
            message: 'Certificate is valid.',
            certificate
        });
    });
};

module.exports = {
    addCertificate,
    getAllCertificates,
    getCertificateById,
    updateCertificate,
    deleteCertificate,
    verifyCertificate
};
