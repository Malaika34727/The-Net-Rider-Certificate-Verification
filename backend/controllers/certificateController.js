
const db = require('../config/db');
const pool = db.promise();

// Certificate category prefixes and detail tables
const categoryConfig = {
    student: {
        prefix: 'TNRC',
        table: 'student_certificates',
        fields: ['course_name', 'student_email', 'institution_name']
    },

    employee: {
        prefix: 'TNRE',
        table: 'employee_certificates',
        fields: ['employee_email', 'designation', 'department']
    },

    internship: {
        prefix: 'TNRI',
        table: 'internship_certificates',
        fields: ['intern_email', 'internship_role', 'duration']
    },

    university: {
        prefix: 'TNRU',
        table: 'university_certificates',
        fields: ['university_name', 'event_name', 'student_email']
    },

    seminar: {
        prefix: 'TNRS',
        table: 'seminar_certificates',
        fields: ['seminar_name', 'participant_email']
    }
};

// Get category-specific fields
const getDetailValues = (category, body) => {
    const fields = categoryConfig[category].fields;

    return fields.map(field => body[field] ?? null);
};

// Save category-specific details
const saveCategoryDetails = async (
    connection,
    category,
    certificateDbId,
    body,
    isUpdate = false
) => {
    const config = categoryConfig[category];

    const fields = config.fields;
    const values = getDetailValues(category, body);

    const columns = ['certificate_id', ...fields];

    const placeholders = columns.map(() => '?').join(', ');

    let sql = `
        INSERT INTO ${config.table}
        (${columns.join(', ')})
        VALUES (${placeholders})
    `;

    if (isUpdate) {
        const updates = fields.map(
            field => `${field} = VALUES(${field})`
        );

        sql += `
            ON DUPLICATE KEY UPDATE
            ${updates.join(', ')}
        `;
    }

    await connection.execute(
        sql,
        [certificateDbId, ...values]
    );
};

// Common certificate SELECT query
const certificateSelectQuery = `
    SELECT
        c.id,
        c.certificate_id,
        c.category,
        c.holder_name,
        c.holder_name AS student_name,

        COALESCE(s.course_name, c.course_name) AS course_name,

        c.issue_date,
        c.expiry_date,
        c.status,
        c.created_at,

        s.student_email,
        s.institution_name,

        e.employee_email,
        e.designation,
        e.department,

        i.intern_email,
        i.internship_role,
        i.duration,

        u.university_name,
        u.event_name,

        sm.seminar_name,
        sm.participant_email

    FROM certificates c

    LEFT JOIN student_certificates s
        ON c.id = s.certificate_id

    LEFT JOIN employee_certificates e
        ON c.id = e.certificate_id

    LEFT JOIN internship_certificates i
        ON c.id = i.certificate_id

    LEFT JOIN university_certificates u
        ON c.id = u.certificate_id

    LEFT JOIN seminar_certificates sm
        ON c.id = sm.certificate_id
`;

// ADD CERTIFICATE
const addCertificate = async (req, res) => {
    let connection;

    try {
        const {
            category,
            holder_name,
            course_name,
            issue_date,
            expiry_date,
            status,
            ...details
        } = req.body;

        if (!category || !categoryConfig[category]) {
            return res.status(400).json({
                message: 'Please select a valid certificate category.'
            });
        }

        if (!holder_name || !issue_date) {
            return res.status(400).json({
                message: 'Holder name and issue date are required.'
            });
        }

        if (category === 'student' && !course_name) {
            return res.status(400).json({
                message: 'Course name is required for student certificates.'
            });
        }

        if (status && !['Active', 'Revoked'].includes(status)) {
            return res.status(400).json({
                message: 'Invalid certificate status.'
            });
        }

        const dateParts = String(issue_date).split('-');
        const certificateYear = Number(dateParts[0]);

        if (
            dateParts.length !== 3 ||
            !/^\d{4}$/.test(dateParts[0]) ||
            !Number.isInteger(certificateYear) ||
            certificateYear < 1900 ||
            certificateYear > 9999
        ) {
            return res.status(400).json({
                message: 'Please provide a valid issue date in YYYY-MM-DD format.'
            });
        }

        const prefix = categoryConfig[category].prefix;

        connection = await pool.getConnection();

        await connection.beginTransaction();

        await connection.execute(
            `INSERT INTO certificate_sequences
            (category, certificate_year, last_number)
            VALUES (?, ?, 0)
            ON DUPLICATE KEY UPDATE last_number = last_number`,
            [category, certificateYear]
        );

        const [sequenceRows] = await connection.execute(
            `SELECT last_number
             FROM certificate_sequences
             WHERE category = ? AND certificate_year = ?
             FOR UPDATE`,
            [category, certificateYear]
        );

        const nextNumber = sequenceRows[0].last_number + 1;

        await connection.execute(
            `UPDATE certificate_sequences
             SET last_number = ?
             WHERE category = ? AND certificate_year = ?`,
            [nextNumber, category, certificateYear]
        );

        const generatedCertificateId =
            `${prefix}-${certificateYear}-${String(nextNumber).padStart(4, '0')}`;

        const [result] = await connection.execute(
            `INSERT INTO certificates
            (
                certificate_id,
                category,
                holder_name,
                course_name,
                issue_date,
                expiry_date,
                status
            )
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                generatedCertificateId,
                category,
                holder_name.trim(),
                null,
                issue_date,
                expiry_date || null,
                status || 'Active'
            ]
        );

        await saveCategoryDetails(
            connection,
            category,
            result.insertId,
            {
                ...details,
                course_name
            }
        );

        await connection.commit();

        return res.status(201).json({
            message: 'Certificate added successfully.',
            certificate_id: generatedCertificateId,
            category
        });

    } catch (error) {
        if (connection) {
            await connection.rollback();
        }

        console.error('Add Certificate Error:', error.message);

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                message: 'Duplicate certificate record.'
            });
        }

        return res.status(500).json({
            message: 'Failed to add certificate.'
        });

    } finally {
        if (connection) {
            connection.release();
        }
    }
};

// GET ALL CERTIFICATES
const getAllCertificates = async (req, res) => {
    try {
        const sql = `
            ${certificateSelectQuery}
            ORDER BY c.id DESC
        `;

        const [results] = await pool.query(sql);

        return res.status(200).json({
            message: 'Certificates fetched successfully.',
            totalCertificates: results.length,
            certificates: results
        });

    } catch (error) {
        console.error('Get Certificates Error:', error.message);

        return res.status(500).json({
            message: 'Failed to fetch certificates.'
        });
    }
};

// GET SINGLE CERTIFICATE
const getCertificateById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^\d+$/.test(id)) {
            return res.status(400).json({
                message: 'Invalid certificate ID.'
            });
        }

        const sql = `
            ${certificateSelectQuery}
            WHERE c.id = ?
        `;

        const [results] = await pool.execute(sql, [id]);

        if (results.length === 0) {
            return res.status(404).json({
                message: 'Certificate not found.'
            });
        }

        return res.status(200).json({
            message: 'Certificate fetched successfully.',
            certificate: results[0]
        });

    } catch (error) {
        console.error('Get Single Certificate Error:', error.message);

        return res.status(500).json({
            message: 'Failed to fetch certificate.'
        });
    }
};

// UPDATE CERTIFICATE
const updateCertificate = async (req, res) => {
    let connection;

    try {
        const { id } = req.params;

        const {
            holder_name,
            course_name,
            issue_date,
            expiry_date,
            status,
            ...details
        } = req.body;

        if (!/^\d+$/.test(id)) {
            return res.status(400).json({
                message: 'Invalid certificate ID.'
            });
        }

        if (!holder_name || !issue_date) {
            return res.status(400).json({
                message: 'Holder name and issue date are required.'
            });
        }

        if (status && !['Active', 'Revoked'].includes(status)) {
            return res.status(400).json({
                message: 'Invalid certificate status.'
            });
        }

        connection = await pool.getConnection();

        await connection.beginTransaction();

        const [existingRows] = await connection.execute(
            `SELECT id, category
             FROM certificates
             WHERE id = ?
             FOR UPDATE`,
            [id]
        );

        if (existingRows.length === 0) {
            await connection.rollback();

            return res.status(404).json({
                message: 'Certificate not found.'
            });
        }

        const existing = existingRows[0];
        const category = existing.category;

        if (category === 'student' && !course_name) {
            await connection.rollback();

            return res.status(400).json({
                message: 'Course name is required for student certificates.'
            });
        }

        await connection.execute(
            `UPDATE certificates
             SET holder_name = ?,
                 course_name = NULL,
                 issue_date = ?,
                 expiry_date = ?,
                 status = ?
             WHERE id = ?`,
            [
                holder_name.trim(),
                issue_date,
                expiry_date || null,
                status || 'Active',
                id
            ]
        );

        await saveCategoryDetails(
            connection,
            category,
            Number(id),
            {
                ...details,
                course_name
            },
            true
        );

        await connection.commit();

        return res.status(200).json({
            message: 'Certificate updated successfully.'
        });

    } catch (error) {
        if (connection) {
            await connection.rollback();
        }

        console.error('Update Certificate Error:', error.message);

        return res.status(500).json({
            message: 'Failed to update certificate.'
        });

    } finally {
        if (connection) {
            connection.release();
        }
    }
};

// DELETE CERTIFICATE
const deleteCertificate = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^\d+$/.test(id)) {
            return res.status(400).json({
                message: 'Invalid certificate ID.'
            });
        }

        const [result] = await pool.execute(
            'DELETE FROM certificates WHERE id = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Certificate not found.'
            });
        }

        return res.status(200).json({
            message: 'Certificate deleted successfully.'
        });

    } catch (error) {
        console.error('Delete Certificate Error:', error.message);

        return res.status(500).json({
            message: 'Failed to delete certificate.'
        });
    }
};

// PUBLIC CERTIFICATE VERIFICATION
const verifyCertificate = async (req, res) => {
    try {
        const certificateId = String(req.params.certificate_id || '')
            .trim()
            .toUpperCase();

        if (!/^TNR[CEIUS]-\d{4}-\d{4}$/.test(certificateId)) {
            return res.status(404).json({
                valid: false,
                message: 'Certificate not found. Invalid certificate.'
            });
        }

        const sql = `
            ${certificateSelectQuery}
            WHERE c.certificate_id = ?
        `;

        const [results] = await pool.execute(sql, [certificateId]);

        if (results.length === 0) {
            return res.status(404).json({
                valid: false,
                message: 'Certificate not found. Invalid certificate.'
            });
        }

        const certificate = results[0];

        // Check revoked status
        if (certificate.status !== 'Active') {
            return res.status(200).json({
                valid: false,
                message: 'This certificate has been revoked.'
            });
        }

        // Check expiry date
        if (certificate.expiry_date) {

            // DATE column is returned as YYYY-MM-DD string
            const expiryDate = certificate.expiry_date;

            // Get today's local date in YYYY-MM-DD format
            const now = new Date();

            const today = [
                now.getFullYear(),
                String(now.getMonth() + 1).padStart(2, '0'),
                String(now.getDate()).padStart(2, '0')
            ].join('-');

            if (expiryDate < today) {
                return res.status(200).json({
                    valid: false,
                    message: 'This certificate has expired.'
                });
            }
        }

        return res.status(200).json({
            valid: true,
            message: 'Certificate is valid.',
            certificate
        });

    } catch (error) {
        console.error('Verify Certificate Error:', error.message);

        return res.status(500).json({
            valid: false,
            message: 'Unable to verify certificate at this time.'
        });
    }
};

module.exports = {
    addCertificate,
    getAllCertificates,
    getCertificateById,
    updateCertificate,
    deleteCertificate,
    verifyCertificate
};
