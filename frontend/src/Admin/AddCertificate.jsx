
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    ArrowLeft,
    Award,
    Save,
    User,
    GraduationCap,
    BriefcaseBusiness,
    University,
    CalendarDays
} from "lucide-react";

import api from "../services/api";
import "./AddCertificate.css";

const initialForms = {
    student: {
        student_name: "",
        course_name: "",
        issue_date: "",
        expiry_date: "",
        status: "Active"
    },

    employee: {
        employee_name: "",
        designation: "",
        department: "",
        issue_date: "",
        expiry_date: "",
        status: "Active"
    },

    internship: {
        intern_name: "",
        internship_role: "",
        internship_duration: "",
        start_date: "",
        end_date: "",
        issue_date: "",
        expiry_date: "",
        status: "Active"
    },

    university: {
        university_student_name: "",
        university_name: "",
        degree_program: "",
        event_name: "",
        issue_date: "",
        expiry_date: "",
        status: "Active"
    },

    seminar: {
        participant_name: "",
        seminar_name: "",
        seminar_date: "",
        issue_date: "",
        expiry_date: "",
        status: "Active"
    }
};

const categories = [
    {
        value: "student",
        label: "Student",
        prefix: "TNRC",
        description: "Course completion certificates",
        icon: GraduationCap
    },
    {
        value: "employee",
        label: "Employee",
        prefix: "TNRE",
        description: "Employee certificates",
        icon: BriefcaseBusiness
    },
    {
        value: "internship",
        label: "Internship",
        prefix: "TNRI",
        description: "Internship completion certificates",
        icon: User
    },
    {
        value: "university",
        label: "University Student",
        prefix: "TNRU",
        description: "University student certificates",
        icon: University
    },
    {
        value: "seminar",
        label: "Seminar",
        prefix: "TNRS",
        description: "Seminar participation certificates",
        icon: CalendarDays
    }
];

function AddCertificate() {
    const navigate = useNavigate();

    const [category, setCategory] = useState("student");
    const [forms, setForms] = useState(initialForms);

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const currentForm = forms[category];

    const getHolderName = () => {
        switch (category) {
            case "student":
                return currentForm.student_name;

            case "employee":
                return currentForm.employee_name;

            case "internship":
                return currentForm.intern_name;

            case "university":
                return currentForm.university_student_name;

            case "seminar":
                return currentForm.participant_name;

            default:
                return "";
        }
    };

    const handleCategoryChange = (value) => {
        setCategory(value);
        setMessage("");
        setError("");
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForms((previous) => ({
            ...previous,
            [category]: {
                ...previous[category],
                [name]: value
            }
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage("");
        setError("");

        try {
            const holderName = getHolderName().trim();

            if (!holderName) {
                setError("Please enter the holder name.");
                setLoading(false);
                return;
            }

            if (!currentForm.issue_date) {
                setError("Please select the issue date.");
                setLoading(false);
                return;
            }

            const payload = {
                category: category,

                ...currentForm,

                // Backend required field
                holder_name: holderName,

                // Required issue date
                issue_date: currentForm.issue_date,

                // Optional expiry date
                expiry_date: currentForm.expiry_date || null
            };

            const response = await api.post(
                "/certificates",
                payload
            );

            setMessage(
                response.data.message ||
                "Certificate added successfully!"
            );

            setForms((previous) => ({
                ...previous,
                [category]: {
                    ...initialForms[category]
                }
            }));

        } catch (err) {
            console.error(
                "Add Certificate Error:",
                err.response?.data || err
            );

            setError(
                err.response?.data?.message ||
                "Unable to add certificate. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    const renderField = (
        label,
        name,
        placeholder,
        type = "text",
        required = true
    ) => (
        <div className="form-group" key={name}>
            <label htmlFor={name}>
                {label} {required && <span>*</span>}
            </label>

            <input
                id={name}
                type={type}
                name={name}
                placeholder={placeholder}
                value={currentForm[name] || ""}
                onChange={handleChange}
                required={required}
            />
        </div>
    );

    const renderDates = () => (
        <>
            {renderField(
                "Issue Date",
                "issue_date",
                "",
                "date"
            )}

            <div className="form-group">
                <label htmlFor="expiry_date">
                    Expiry Date
                </label>

                <input
                    id="expiry_date"
                    type="date"
                    name="expiry_date"
                    value={currentForm.expiry_date}
                    onChange={handleChange}
                />

                <small>
                    Leave empty if the certificate does not expire.
                </small>
            </div>
        </>
    );

    const renderStatus = () => (
        <div className="form-group">
            <label htmlFor="status">
                Certificate Status <span>*</span>
            </label>

            <select
                id="status"
                name="status"
                value={currentForm.status}
                onChange={handleChange}
                required
            >
                <option value="Active">Active</option>
                <option value="Revoked">Revoked</option>
            </select>
        </div>
    );

    const renderCategoryFields = () => {
        switch (category) {

            case "student":
                return (
                    <>
                        {renderField(
                            "Student Name",
                            "student_name",
                            "Enter student name"
                        )}

                        {renderField(
                            "Course Name",
                            "course_name",
                            "Enter course name"
                        )}

                        {renderDates()}
                        {renderStatus()}
                    </>
                );

            case "employee":
                return (
                    <>
                        {renderField(
                            "Employee Name",
                            "employee_name",
                            "Enter employee name"
                        )}

                        {renderField(
                            "Designation",
                            "designation",
                            "Enter designation"
                        )}

                        {renderField(
                            "Department",
                            "department",
                            "Enter department"
                        )}

                        {renderDates()}
                        {renderStatus()}
                    </>
                );

            case "internship":
                return (
                    <>
                        {renderField(
                            "Intern Name",
                            "intern_name",
                            "Enter intern name"
                        )}

                        {renderField(
                            "Internship Role",
                            "internship_role",
                            "Enter internship role"
                        )}

                        {renderField(
                            "Internship Duration",
                            "internship_duration",
                            "e.g. 6 Weeks"
                        )}

                        {renderField(
                            "Start Date",
                            "start_date",
                            "",
                            "date"
                        )}

                        {renderField(
                            "End Date",
                            "end_date",
                            "",
                            "date"
                        )}

                        {renderDates()}
                        {renderStatus()}
                    </>
                );

            case "university":
                return (
                    <>
                        {renderField(
                            "University Student Name",
                            "university_student_name",
                            "Enter student name"
                        )}

                        {renderField(
                            "University Name",
                            "university_name",
                            "Enter university name"
                        )}

                        {renderField(
                            "Degree Program",
                            "degree_program",
                            "e.g. BS Computer Science"
                        )}

                        {renderField(
                            "Event Name",
                            "event_name",
                            "Enter event name"
                        )}

                        {renderDates()}
                        {renderStatus()}
                    </>
                );

            case "seminar":
                return (
                    <>
                        {renderField(
                            "Participant Name",
                            "participant_name",
                            "Enter participant name"
                        )}

                        {renderField(
                            "Seminar Name",
                            "seminar_name",
                            "Enter seminar name"
                        )}

                        {renderField(
                            "Seminar Date",
                            "seminar_date",
                            "",
                            "date"
                        )}

                        {renderDates()}
                        {renderStatus()}
                    </>
                );

            default:
                return null;
        }
    };

    const selectedCategory = categories.find(
        (item) => item.value === category
    );

    return (
        <div className="add-certificate-page">

            <div className="add-certificate-header">

                <button
                    type="button"
                    className="back-button"
                    onClick={() => navigate("/admin/dashboard")}
                >
                    <ArrowLeft size={18} />
                    Back to Dashboard
                </button>

                <div>
                    <span className="add-eyebrow">
                        THE NET RIDER / ADMINISTRATION
                    </span>

                    <h1>Add New Certificate</h1>

                    <p>
                        Register a new certificate by selecting its
                        category and completing the required information.
                    </p>
                </div>

            </div>

            <div className="certificate-form-card">

                <div className="form-card-heading">

                    <div className="form-heading-icon">
                        <Award size={25} />
                    </div>

                    <div>
                        <h2>Certificate Information</h2>

                        <p>
                            Select a certificate category and enter its details.
                        </p>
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

                <div className="category-section">

                    <label className="section-label">
                        Select Certificate Category
                    </label>

                    <div className="category-grid">

                        {categories.map((item) => {
                            const Icon = item.icon;

                            return (
                                <button
                                    type="button"
                                    key={item.value}
                                    className={`category-option ${
                                        category === item.value
                                            ? "selected"
                                            : ""
                                    }`}
                                    onClick={() =>
                                        handleCategoryChange(item.value)
                                    }
                                >
                                    <span className="category-icon">
                                        <Icon size={22} />
                                    </span>

                                    <span className="category-info">
                                        <strong>{item.label}</strong>
                                        <small>{item.description}</small>
                                    </span>

                                    <span className="category-check">
                                        ✓
                                    </span>
                                </button>
                            );
                        })}

                    </div>

                </div>

                <div className="selected-category-info">

                    <div>
                        <span>SELECTED CATEGORY</span>
                        <h3>{selectedCategory.label} Certificate</h3>
                    </div>

                    <div className="prefix-preview">
                        <small>Certificate ID Prefix</small>

                        <strong>
                            {selectedCategory.prefix}-YYYY-0001
                        </strong>
                    </div>

                </div>

                <form onSubmit={handleSubmit}>

                    <div className="form-section-title">
                        <h3>Enter Certificate Details</h3>
                        <p>Fields marked with * are required.</p>
                    </div>

                    <div className="form-grid">
                        {renderCategoryFields()}
                    </div>

                    <div className="automatic-id-note">
                        <Award size={19} />

                        <p>
                            Certificate ID will be generated automatically
                            when you save this certificate.
                        </p>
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

                            {loading
                                ? "Saving..."
                                : "Save Certificate"}
                        </button>

                    </div>

                </form>

            </div>
        </div>
    );
}

export default AddCertificate;
