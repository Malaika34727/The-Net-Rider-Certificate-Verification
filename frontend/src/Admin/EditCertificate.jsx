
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

const categoryFields = {
    student: [
        { name: "student_name", label: "Student Name", required: true },
        { name: "course_name", label: "Course Name", required: true }
    ],
    employee: [
        { name: "employee_name", label: "Employee Name", required: true },
        { name: "designation", label: "Designation", required: true },
        { name: "department", label: "Department" }
    ],
    internship: [
        { name: "intern_name", label: "Intern Name", required: true },
        { name: "internship_role", label: "Internship Role", required: true },
        { name: "internship_duration", label: "Internship Duration" },
        { name: "start_date", label: "Start Date", type: "date" },
        { name: "end_date", label: "End Date", type: "date" }
    ],
    university: [
        { name: "university_student_name", label: "Student Name", required: true },
        { name: "university_name", label: "University Name", required: true },
        { name: "degree_program", label: "Degree Program", required: true },
        { name: "event_name", label: "Event Name" }
    ],
    seminar: [
        { name: "participant_name", label: "Participant Name", required: true },
        { name: "seminar_name", label: "Seminar Name", required: true },
        { name: "seminar_date", label: "Seminar Date", type: "date" }
    ]
};

const categoryLabels = {
    student: "Student Certificate",
    employee: "Employee Certificate",
    internship: "Internship Certificate",
    university: "University Student Certificate",
    seminar: "Seminar Certificate"
};

const emptyForm = {
    certificate_id: "",
    category: "student",
    holder_name: "",
    student_name: "",
    course_name: "",
    employee_name: "",
    designation: "",
    department: "",
    intern_name: "",
    internship_role: "",
    internship_duration: "",
    start_date: "",
    end_date: "",
    university_student_name: "",
    university_name: "",
    degree_program: "",
    event_name: "",
    participant_name: "",
    seminar_name: "",
    seminar_date: "",
    issue_date: "",
    expiry_date: "",
    status: "Active"
};

function formatInputDate(date) {
    if (!date) return "";

    const value = String(date);

    if (/^\d{4}-\d{2}-\d{2}/.test(value)) {
        return value.slice(0, 10);
    }

    const parsed = new Date(date);

    return Number.isNaN(parsed.getTime())
        ? ""
        : parsed.toISOString().slice(0, 10);
}

function getHolderName(data) {
    return (
        data.holder_name ||
        data.student_name ||
        data.employee_name ||
        data.intern_name ||
        data.university_student_name ||
        data.participant_name ||
        ""
    );
}

function EditCertificate() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const [formData, setFormData] = useState(emptyForm);

    const [admin] = useState(() => {
        try {
            return JSON.parse(
                localStorage.getItem("proofmark_admin") || "{}"
            );
        } catch {
            return {};
        }
    });

    const adminName =
        admin.username?.toLowerCase().includes("proofmark")
            ? "Administrator"
            : admin.username || "Administrator";

    useEffect(() => {
        let active = true;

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
                    throw new Error("Certificate record not found.");
                }

                const category = String(
                    certificate.category || "student"
                ).toLowerCase();

                if (!categoryFields[category]) {
                    throw new Error("Unsupported certificate category.");
                }

                const loadedData = {
                    ...emptyForm,
                    ...certificate,
                    category,
                    holder_name: getHolderName(certificate),
                    issue_date: formatInputDate(certificate.issue_date),
                    expiry_date: formatInputDate(certificate.expiry_date),
                    start_date: formatInputDate(certificate.start_date),
                    end_date: formatInputDate(certificate.end_date),
                    seminar_date: formatInputDate(certificate.seminar_date),
                    status: certificate.status || "Active"
                };

                if (active) {
                    setFormData(loadedData);
                }

            } catch (error) {
                console.error("Fetch certificate error:", error);

                if (active) {
                    setErrorMessage(
                        error.response?.data?.message ||
                        error.message ||
                        "Unable to load certificate details."
                    );
                }
            } finally {
                if (active) setLoading(false);
            }
        };

        fetchCertificate();

        return () => {
            active = false;
        };
    }, [id]);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const getCurrentHolder = () => {
        const fields = categoryFields[formData.category] || [];

        const holderField = fields.find((field) =>
            field.name.endsWith("_name")
        );

        return holderField
            ? formData[holderField.name] || ""
            : formData.holder_name || "";
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setErrorMessage("");
        setSuccessMessage("");

        const fields = categoryFields[formData.category] || [];

        for (const field of fields) {
            if (
                field.required &&
                !String(formData[field.name] || "").trim()
            ) {
                setErrorMessage(`${field.label} is required.`);
                return;
            }
        }

        const holderName = getCurrentHolder();

        if (!holderName.trim() || !formData.issue_date) {
            setErrorMessage(
                "Holder name and issue date are required."
            );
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

            const payload = {
                ...formData,
                holder_name: holderName.trim(),
                issue_date: formData.issue_date,
                expiry_date: formData.expiry_date || null
            };

            // Certificate ID is deliberately not sent.
            delete payload.certificate_id;
            delete payload.id;
            delete payload.created_at;
            delete payload.updated_at;

            await api.put(`/certificates/${id}`, payload);

            setSuccessMessage(
                "Certificate updated successfully!"
            );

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

    const handleLogout = () => {
        localStorage.removeItem("proofmark_token");
        localStorage.removeItem("proofmark_admin");

        navigate("/admin/login", { replace: true });
    };

    const visibleFields = categoryFields[formData.category] || [];

    return (
        <div className="dashboard-layout edit-dashboard-layout">

            {sidebarOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <aside
                className={`dashboard-sidebar ${
                    sidebarOpen ? "open" : ""
                }`}
            >
                <div className="sidebar-brand">
                    <img
                        src="/logo.png"
                        alt="The Net Rider Logo"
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
                            {adminName.charAt(0).toUpperCase()}
                        </div>

                        <div className="profile-info">
                            <strong>{adminName}</strong>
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

                <section className="dashboard-content edit-content">

                    <div className="edit-page-intro">
                        <div>
                            <span className="edit-eyebrow">
                                CERTIFICATE MANAGEMENT
                            </span>

                            <h2>Edit Certificate Details</h2>

                            <p>
                                Update the information of your selected
                                certificate.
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
                                    Update the information below and save
                                    your changes.
                                </p>
                            </div>
                        </div>

                        {loading ? (
                            <div className="edit-loading">
                                <LoaderCircle size={28} />
                                <span>Loading certificate details...</span>
                            </div>
                        ) : (
                            <>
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

                                {!errorMessage || formData.certificate_id ? (
                                    <form
                                        className="edit-certificate-form"
                                        onSubmit={handleSubmit}
                                    >
                                        <div className="edit-readonly-info">
                                            <span>Certificate ID</span>
                                            <strong>
                                                {formData.certificate_id}
                                            </strong>
                                            <small>
                                                Certificate ID cannot be changed.
                                            </small>
                                        </div>

                                        <div className="edit-category-info">
                                            <span>Certificate Category</span>
                                            <strong>
                                                {categoryLabels[formData.category]}
                                            </strong>
                                        </div>

                                        <div className="edit-form-grid">

                                            {visibleFields.map((field) => (
                                                <div
                                                    className="edit-field"
                                                    key={field.name}
                                                >
                                                    <label htmlFor={field.name}>
                                                        {field.label}
                                                        {field.required && (
                                                            <span>*</span>
                                                        )}
                                                    </label>

                                                    <input
                                                        id={field.name}
                                                        type={field.type || "text"}
                                                        name={field.name}
                                                        value={
                                                            formData[field.name] || ""
                                                        }
                                                        onChange={handleChange}
                                                        placeholder={`Enter ${field.label.toLowerCase()}`}
                                                        required={field.required}
                                                    />
                                                </div>
                                            ))}

                                            <div className="edit-field">
                                                <label htmlFor="issue_date">
                                                    Issue Date <span>*</span>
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
                                                    Leave empty if there is no expiry.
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
                                ) : null}
                            </>
                        )}
                    </div>
                </section>
            </main>
        </div>
    );
}

export default EditCertificate;
