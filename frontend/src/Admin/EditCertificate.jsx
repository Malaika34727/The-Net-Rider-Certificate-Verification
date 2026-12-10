
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    LayoutDashboard,
    Award,
    PlusCircle,
    Menu,
    X,
    LogOut,
    ShieldCheck,
    ArrowLeft,
    Save,
    LoaderCircle
} from "lucide-react";

import api from "../services/api";
import "./EditCertificate.css";

function EditCertificate() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const [formData, setFormData] = useState({
        certificate_id: "",
        student_name: "",
        course_name: "",
        issue_date: "",
        expiry_date: "",
        status: "Active"
    });

    const admin = JSON.parse(
        localStorage.getItem("proofmark_admin") || "{}"
    );

    // Convert database date into YYYY-MM-DD for date inputs
    const formatInputDate = (date) => {
        if (!date) return "";

        if (typeof date === "string") {
            return date.slice(0, 10);
        }

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "";
        }

        return parsedDate.toISOString().slice(0, 10);
    };

    // Fetch existing certificate
    useEffect(() => {
        const fetchCertificate = async () => {
            try {
                setLoading(true);
                setErrorMessage("");

                const response = await api.get(`/certificates/${id}`);

                const certificate =
                    response.data.certificate ||
                    response.data.data ||
                    response.data;

                if (!certificate || !certificate.id) {
                    setErrorMessage("Certificate record not found.");
                    return;
                }

                setFormData({
                    certificate_id: certificate.certificate_id || "",
                    student_name: certificate.student_name || "",
                    course_name: certificate.course_name || "",
                    issue_date: formatInputDate(certificate.issue_date),
                    expiry_date: formatInputDate(certificate.expiry_date),
                    status: certificate.status || "Active"
                });

            } catch (error) {
                console.error("Fetch certificate error:", error);

                setErrorMessage(
                    error.response?.data?.message ||
                    "Unable to load certificate details."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchCertificate();
    }, [id]);

    // Handle form input changes
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    // Update certificate
    const handleSubmit = async (event) => {
        event.preventDefault();

        setErrorMessage("");
        setSuccessMessage("");

        if (
            !formData.certificate_id.trim() ||
            !formData.student_name.trim() ||
            !formData.course_name.trim() ||
            !formData.issue_date
        ) {
            setErrorMessage("Please fill in all required fields.");
            return;
        }

        if (
            formData.expiry_date &&
            formData.expiry_date < formData.issue_date
        ) {
            setErrorMessage(
                "Expiry date cannot be earlier than issue date."
            );
            return;
        }

        try {
            setSaving(true);

            await api.put(`/certificates/${id}`, {
                certificate_id: formData.certificate_id.trim(),
                student_name: formData.student_name.trim(),
                course_name: formData.course_name.trim(),
                issue_date: formData.issue_date,
                expiry_date: formData.expiry_date || null,
                status: formData.status
            });

            setSuccessMessage("Certificate updated successfully!");

            setTimeout(() => {
                navigate("/admin/manage-certificates");
            }, 1000);

        } catch (error) {
            console.error("Update certificate error:", error);

            setErrorMessage(
                error.response?.data?.message ||
                "Unable to update certificate. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    // Logout
    const handleLogout = () => {
        localStorage.removeItem("proofmark_token");
        localStorage.removeItem("proofmark_admin");

        navigate("/admin/login", { replace: true });
    };

    return (
        <div className="dashboard-layout">

            {/* MOBILE OVERLAY */}
            {sidebarOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* SIDEBAR */}
            <aside
                className={`dashboard-sidebar ${
                    sidebarOpen ? "open" : ""
                }`}
            >

                <div className="sidebar-brand">
                    <img
                        src="/logo.png"
                        alt="Proofmark Logo"
                        className="sidebar-logo-img"
                    />

                    <button
                        className="sidebar-close"
                        onClick={() => setSidebarOpen(false)}
                        aria-label="Close menu"
                    >
                        <X size={22} />
                    </button>
                </div>

                <p className="sidebar-label">MAIN MENU</p>

                <nav className="sidebar-nav">

                    <button
                        className="nav-item"
                        onClick={() => navigate("/admin/dashboard")}
                    >
                        <LayoutDashboard size={19} />
                        <span>Dashboard</span>
                    </button>

                    <button
                        className="nav-item active"
                        onClick={() =>
                            navigate("/admin/manage-certificates")
                        }
                    >
                        <Award size={19} />
                        <span>Manage Certificates</span>
                    </button>

                    <button
                        className="nav-item"
                        onClick={() => navigate("/admin/add-certificate")}
                    >
                        <PlusCircle size={19} />
                        <span>Add Certificate</span>
                    </button>

                </nav>

                <div className="sidebar-bottom">

                    <div className="admin-profile">
                        <div className="profile-avatar">
                            {admin.username?.charAt(0)?.toUpperCase() || "A"}
                        </div>

                        <div className="profile-info">
                            <strong>
                                {admin.username || "Administrator"}
                            </strong>
                            <span>Super Admin</span>
                        </div>
                    </div>

                    <button
                        className="logout-button"
                        onClick={handleLogout}
                    >
                        <LogOut size={18} />
                        Logout
                    </button>

                </div>

            </aside>

            {/* MAIN CONTENT */}
            <main className="dashboard-main">

                <header className="dashboard-header">

                    <button
                        className="mobile-menu-button"
                        onClick={() => setSidebarOpen(true)}
                        aria-label="Open menu"
                    >
                        <Menu size={24} />
                    </button>

                    <div>
                        <h1>Edit Certificate</h1>
                        <p>Update an existing certificate record.</p>
                    </div>

                    <div className="header-security">
                        <ShieldCheck size={19} />
                        <span>Secure Admin Panel</span>
                    </div>

                </header>

                <section className="dashboard-content">

                    <div className="edit-page-intro">

                        <div>
                            <span className="edit-eyebrow">
                                CERTIFICATE MANAGEMENT
                            </span>

                            <h2>Edit Certificate Details</h2>

                            <p>
                                Make changes to the selected certificate record.
                            </p>
                        </div>

                        <button
                            className="edit-back-button"
                            onClick={() =>
                                navigate("/admin/manage-certificates")
                            }
                        >
                            <ArrowLeft size={17} />
                            Back to Certificates
                        </button>

                    </div>

                    <div className="edit-form-card">

                        <div className="edit-form-heading">
                            <div className="edit-heading-icon">
                                <Award size={24} />
                            </div>

                            <div>
                                <h3>Certificate Information</h3>
                                <p>
                                    Update the information below and save changes.
                                </p>
                            </div>
                        </div>

                        {loading ? (

                            <div className="edit-loading">
                                <LoaderCircle size={28} />
                                <span>Loading certificate details...</span>
                            </div>

                        ) : (

                            <form
                                className="edit-certificate-form"
                                onSubmit={handleSubmit}
                            >

                                {errorMessage && (
                                    <div className="edit-alert error">
                                        {errorMessage}
                                    </div>
                                )}

                                {successMessage && (
                                    <div className="edit-alert success">
                                        {successMessage}
                                    </div>
                                )}

                                <div className="edit-form-grid">

                                    <div className="edit-field">
                                        <label htmlFor="certificate_id">
                                            Certificate ID
                                            <span>*</span>
                                        </label>

                                        <input
                                            id="certificate_id"
                                            type="text"
                                            name="certificate_id"
                                            value={formData.certificate_id}
                                            onChange={handleChange}
                                            placeholder="e.g. PM-2026-001"
                                            required
                                        />
                                    </div>

                                    <div className="edit-field">
                                        <label htmlFor="student_name">
                                            Student Name
                                            <span>*</span>
                                        </label>

                                        <input
                                            id="student_name"
                                            type="text"
                                            name="student_name"
                                            value={formData.student_name}
                                            onChange={handleChange}
                                            placeholder="Enter student name"
                                            required
                                        />
                                    </div>

                                    <div className="edit-field edit-full-width">
                                        <label htmlFor="course_name">
                                            Course Name
                                            <span>*</span>
                                        </label>

                                        <input
                                            id="course_name"
                                            type="text"
                                            name="course_name"
                                            value={formData.course_name}
                                            onChange={handleChange}
                                            placeholder="Enter course name"
                                            required
                                        />
                                    </div>

                                    <div className="edit-field">
                                        <label htmlFor="issue_date">
                                            Issue Date
                                            <span>*</span>
                                        </label>

                                        <input
                                            id="issue_date"
                                            type="date"
                                            name="issue_date"
                                            value={formData.issue_date}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="edit-field">
                                        <label htmlFor="expiry_date">
                                            Expiry Date
                                        </label>

                                        <input
                                            id="expiry_date"
                                            type="date"
                                            name="expiry_date"
                                            value={formData.expiry_date}
                                            onChange={handleChange}
                                        />

                                        <small>
                                            Leave empty if the certificate has no expiry.
                                        </small>
                                    </div>

                                    <div className="edit-field edit-full-width">
                                        <label htmlFor="status">
                                            Certificate Status
                                            <span>*</span>
                                        </label>

                                        <select
                                            id="status"
                                            name="status"
                                            value={formData.status}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="Active">
                                                Active
                                            </option>

                                            <option value="Revoked">
                                                Revoked
                                            </option>
                                        </select>
                                    </div>

                                </div>

                                <div className="edit-form-actions">

                                    <button
                                        type="button"
                                        className="edit-cancel-button"
                                        onClick={() =>
                                            navigate("/admin/manage-certificates")
                                        }
                                        disabled={saving}
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="edit-save-button"
                                        disabled={saving}
                                    >
                                        {saving ? (
                                            <>
                                                <LoaderCircle size={18} />
                                                Saving...
                                            </>
                                        ) : (
                                            <>
                                                <Save size={18} />
                                                Save Changes
                                            </>
                                        )}
                                    </button>

                                </div>

                            </form>

                        )}

                    </div>

                </section>

            </main>

        </div>
    );
}

export default EditCertificate;
