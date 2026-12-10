
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Award, Save } from "lucide-react";
import api from "../services/api";
import "./AddCertificate.css";

function AddCertificate() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        certificate_id: "",
        student_name: "",
        course_name: "",
        issue_date: "",
        expiry_date: "",
        status: "Active"
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage("");
        setError("");

        try {
            const payload = {
                ...formData,
                expiry_date: formData.expiry_date || null
            };

            const response = await api.post("/certificates", payload);

            setMessage(
                response.data.message || "Certificate added successfully!"
            );

            setFormData({
                certificate_id: "",
                student_name: "",
                course_name: "",
                issue_date: "",
                expiry_date: "",
                status: "Active"
            });

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to add certificate. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-certificate-page">

            <div className="add-certificate-header">
                <button
                    className="back-button"
                    onClick={() => navigate("/admin/dashboard")}
                >
                    <ArrowLeft size={18} />
                    Back to Dashboard
                </button>

                <div>
                    <h1>Add New Certificate</h1>
                    <p>Enter certificate details to register a new record.</p>
                </div>
            </div>

            <div className="certificate-form-card">

                <div className="form-card-heading">
                    <div className="form-heading-icon">
                        <Award size={25} />
                    </div>

                    <div>
                        <h2>Certificate Information</h2>
                        <p>Complete all required fields below.</p>
                    </div>
                </div>

                {message && (
                    <div className="form-alert success-alert">
                        {message}
                    </div>
                )}

                {error && (
                    <div className="form-alert error-alert">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="form-grid">

                        <div className="form-group">
                            <label>Certificate ID *</label>
                            <input
                                type="text"
                                name="certificate_id"
                                placeholder="e.g. PM-2026-001"
                                value={formData.certificate_id}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Student Name *</label>
                            <input
                                type="text"
                                name="student_name"
                                placeholder="Enter student name"
                                value={formData.student_name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Course Name *</label>
                            <input
                                type="text"
                                name="course_name"
                                placeholder="Enter course name"
                                value={formData.course_name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Issue Date *</label>
                            <input
                                type="date"
                                name="issue_date"
                                value={formData.issue_date}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Expiry Date</label>
                            <input
                                type="date"
                                name="expiry_date"
                                value={formData.expiry_date}
                                onChange={handleChange}
                            />
                            <small>Leave empty if the certificate does not expire.</small>
                        </div>

                        <div className="form-group">
                            <label>Certificate Status *</label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                required
                            >
                                <option value="Active">Active</option>
                                <option value="Revoked">Revoked</option>
                            </select>
                        </div>

                    </div>

                    <div className="form-actions">
                        <button
                            type="button"
                            className="cancel-button"
                            onClick={() => navigate("/admin/dashboard")}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="save-certificate-button"
                            disabled={loading}
                        >
                            <Save size={18} />
                            {loading ? "Saving..." : "Save Certificate"}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}

export default AddCertificate;
