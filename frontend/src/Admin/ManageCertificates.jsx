
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    LayoutDashboard,
    Award,
    PlusCircle,
    Search,
    Trash2,
    RefreshCw,
    Menu,
    X,
    LogOut,
    ShieldCheck,
    Pencil,
    Ban,
    Layers
} from "lucide-react";

import api from "../services/api";
import "./ManageCertificates.css";

function ManageCertificates() {
    const navigate = useNavigate();

    const [certificates, setCertificates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [categoryFilter, setCategoryFilter] = useState("All");
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    // Safely get admin details
    const getAdminDetails = () => {
        try {
            return JSON.parse(
                localStorage.getItem("proofmark_admin") || "{}"
            );
        } catch {
            return {};
        }
    };

    const admin = getAdminDetails();

    const adminDisplayName =
        admin.username && !/proofmark/i.test(admin.username)
            ? admin.username
            : "Administrator";

    // Fetch certificates
    const fetchCertificates = async () => {
        try {
            setLoading(true);
            setErrorMessage("");

            const response = await api.get("/certificates");

            setCertificates(response.data.certificates || []);

        } catch (error) {
            console.error("Manage certificates error:", error);

            setErrorMessage(
                error.response?.data?.message ||
                error.message ||
                "Unable to load certificates."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCertificates();
    }, []);

    // Get holder name for all categories
    const getHolderName = (certificate) => {
        return (
            certificate.holder_name ||
            certificate.student_name ||
            certificate.employee_name ||
            certificate.intern_name ||
            certificate.university_student_name ||
            certificate.participant_name ||
            "—"
        );
    };

    // Get category name
    const getCategoryName = (category) => {
        const categories = {
            student: "Student",
            employee: "Employee",
            internship: "Internship",
            university: "University",
            seminar: "Seminar"
        };

        return categories[category?.toLowerCase()] || category || "—";
    };

    // Get category-specific certificate detail
    const getCertificateDetail = (certificate) => {
        const category = certificate.category?.toLowerCase();

        switch (category) {
            case "student":
                return certificate.course_name || "—";

            case "employee":
                return certificate.designation || "—";

            case "internship":
                return certificate.internship_role || "—";

            case "university":
                return certificate.event_name || "—";

            case "seminar":
                return certificate.seminar_name || "—";

            default:
                return (
                    certificate.course_name ||
                    certificate.designation ||
                    certificate.internship_role ||
                    certificate.event_name ||
                    certificate.seminar_name ||
                    "—"
                );
        }
    };

    // Search and filter
    const filteredCertificates = useMemo(() => {
        return certificates.filter((certificate) => {
            const search = searchTerm.toLowerCase().trim();

            const holderName = getHolderName(certificate).toLowerCase();
            const certificateId =
                certificate.certificate_id?.toLowerCase() || "";
            const detail =
                getCertificateDetail(certificate).toLowerCase();

            const matchesSearch =
                certificateId.includes(search) ||
                holderName.includes(search) ||
                detail.includes(search);

            const matchesStatus =
                statusFilter === "All" ||
                certificate.status?.toLowerCase() ===
                    statusFilter.toLowerCase();

            const matchesCategory =
                categoryFilter === "All" ||
                certificate.category?.toLowerCase() ===
                    categoryFilter.toLowerCase();

            return (
                matchesSearch &&
                matchesStatus &&
                matchesCategory
            );
        });
    }, [
        certificates,
        searchTerm,
        statusFilter,
        categoryFilter
    ]);

    // Delete certificate
    const handleDelete = async (id, certificateId) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete certificate ${certificateId}?`
        );

        if (!confirmed) return;

        try {
            setDeletingId(id);

            await api.delete(`/certificates/${id}`);

            setCertificates((previous) =>
                previous.filter(
                    (certificate) => certificate.id !== id
                )
            );

        } catch (error) {
            console.error("Delete certificate error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to delete certificate."
            );
        } finally {
            setDeletingId(null);
        }
    };

    // Edit certificate
    const handleEdit = (id) => {
        navigate(`/admin/edit-certificate/${id}`);
    };

    // Logout
    const handleLogout = () => {
        localStorage.removeItem("proofmark_token");
        localStorage.removeItem("proofmark_admin");

        navigate("/admin/login", { replace: true });
    };

    // Format date
    const formatDate = (date) => {
        if (!date) return "—";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return date;
        }

        return parsedDate.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    // Statistics
    const totalCertificates = certificates.length;

    const activeCertificates = certificates.filter(
        (item) => item.status?.toLowerCase() === "active"
    ).length;

    const revokedCertificates = certificates.filter(
        (item) => item.status?.toLowerCase() === "revoked"
    ).length;

    return (
        <div className="dashboard-layout">

            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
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
                        onClick={() => {
                            navigate("/admin/dashboard");
                            setSidebarOpen(false);
                        }}
                    >
                        <LayoutDashboard size={19} />
                        <span>Dashboard</span>
                    </button>

                    <button
                        className="nav-item active"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <Award size={19} />
                        <span>Manage Certificates</span>
                    </button>

                    <button
                        className="nav-item"
                        onClick={() => {
                            navigate("/admin/add-certificate");
                            setSidebarOpen(false);
                        }}
                    >
                        <PlusCircle size={19} />
                        <span>Add Certificate</span>
                    </button>

                </nav>

                {/* Sidebar Bottom */}
                <div className="sidebar-bottom">

                    <div className="admin-profile">

                        <div className="profile-avatar">
                            {adminDisplayName.charAt(0).toUpperCase()}
                        </div>

                        <div className="profile-info">
                            <strong>{adminDisplayName}</strong>
                            <span>Super Admin</span>
                        </div>

                    </div>

                    <button
                        className="logout-button"
                        onClick={handleLogout}
                    >
                        <LogOut size={18} />
                        <span>Logout</span>
                    </button>

                </div>

            </aside>

            {/* Main Content */}
            <main className="dashboard-main">

                {/* Header */}
                <header className="dashboard-header">

                    <button
                        className="mobile-menu-button"
                        onClick={() => setSidebarOpen(true)}
                        aria-label="Open menu"
                    >
                        <Menu size={24} />
                    </button>

                    <div className="header-title">
                        <h1>Manage Certificates</h1>
                        <p>
                            View, search and manage certificate records.
                        </p>
                    </div>

                    <div className="header-security">
                        <ShieldCheck size={19} />
                        <span>Secure Admin Panel</span>
                    </div>

                </header>

                {/* Page Content */}
                <section className="dashboard-content">

                    {/* Page Intro */}
                    <div className="manage-intro">

                        <div>
                            <span className="manage-eyebrow">
                                THE NET RIDER | CERTIFICATE MANAGEMENT
                            </span>

                            <h2>All Certificates</h2>

                            <p>
                                Manage all certificate categories
                                from one place.
                            </p>
                        </div>

                        <button
                            className="manage-add-button"
                            onClick={() =>
                                navigate("/admin/add-certificate")
                            }
                        >
                            <PlusCircle size={18} />
                            Add Certificate
                        </button>

                    </div>

                    {/* Summary Cards */}
                    <div className="manage-summary">

                        <div className="manage-stat-card total">

                            <div className="manage-stat-icon blue">
                                <Award size={26} />
                            </div>

                            <div className="manage-stat-info">
                                <span>Total Certificates</span>
                                <strong>
                                    {loading ? "..." : totalCertificates}
                                </strong>
                            </div>

                        </div>

                        <div className="manage-stat-card active">

                            <div className="manage-stat-icon steel">
                                <ShieldCheck size={26} />
                            </div>

                            <div className="manage-stat-info">
                                <span>Active Certificates</span>
                                <strong>
                                    {loading ? "..." : activeCertificates}
                                </strong>
                            </div>

                        </div>

                        <div className="manage-stat-card revoked">

                            <div className="manage-stat-icon red">
                                <Ban size={26} />
                            </div>

                            <div className="manage-stat-info">
                                <span>Revoked Certificates</span>
                                <strong>
                                    {loading ? "..." : revokedCertificates}
                                </strong>
                            </div>

                        </div>

                        <div className="manage-stat-card categories">

                            <div className="manage-stat-icon silver">
                                <Layers size={26} />
                            </div>

                            <div className="manage-stat-info">
                                <span>Certificate Categories</span>
                                <strong>5</strong>
                            </div>

                        </div>

                    </div>

                    {/* Certificate Table Card */}
                    <div className="manage-table-card">

                        <div className="manage-table-heading">

                            <div>
                                <h3>Certificate Directory</h3>
                                <p>
                                    {filteredCertificates.length} record(s) found
                                </p>
                            </div>

                            <button
                                className="manage-refresh-button"
                                onClick={fetchCertificates}
                                disabled={loading}
                            >
                                <RefreshCw
                                    size={16}
                                    className={loading ? "refreshing" : ""}
                                />
                                Refresh
                            </button>

                        </div>

                        {/* Search and Filters */}
                        <div className="manage-toolbar">

                            <div className="manage-search">
                                <Search size={18} />

                                <input
                                    type="text"
                                    placeholder="Search ID, holder name or detail..."
                                    value={searchTerm}
                                    onChange={(event) =>
                                        setSearchTerm(event.target.value)
                                    }
                                />
                            </div>

                            <select
                                className="manage-filter"
                                value={categoryFilter}
                                onChange={(event) =>
                                    setCategoryFilter(event.target.value)
                                }
                                aria-label="Filter by category"
                            >
                                <option value="All">All Categories</option>
                                <option value="student">Student</option>
                                <option value="employee">Employee</option>
                                <option value="internship">Internship</option>
                                <option value="university">University</option>
                                <option value="seminar">Seminar</option>
                            </select>

                            <select
                                className="manage-filter"
                                value={statusFilter}
                                onChange={(event) =>
                                    setStatusFilter(event.target.value)
                                }
                                aria-label="Filter by status"
                            >
                                <option value="All">All Statuses</option>
                                <option value="Active">Active</option>
                                <option value="Revoked">Revoked</option>
                            </select>

                        </div>

                        {/* Error Message */}
                        {errorMessage && (
                            <div className="manage-error">
                                {errorMessage}
                            </div>
                        )}

                        {/* Table */}
                        <div className="manage-table-wrapper">

                            <table className="manage-table">

                                <thead>
                                    <tr>
                                        <th>Certificate ID</th>
                                        <th>Holder Name</th>
                                        <th>Category</th>
                                        <th>Certificate Detail</th>
                                        <th>Issue Date</th>
                                        <th>Expiry Date</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {loading ? (

                                        <tr>
                                            <td colSpan="8" className="manage-empty">
                                                Loading certificate records...
                                            </td>
                                        </tr>

                                    ) : errorMessage ? (

                                        <tr>
                                            <td colSpan="8" className="manage-empty">
                                                Could not load records.
                                            </td>
                                        </tr>

                                    ) : filteredCertificates.length === 0 ? (

                                        <tr>
                                            <td colSpan="8" className="manage-empty">
                                                No matching certificates found.
                                            </td>
                                        </tr>

                                    ) : (

                                        filteredCertificates.map((certificate) => (

                                            <tr key={certificate.id}>

                                                <td className="manage-certificate-id">
                                                    {certificate.certificate_id || "—"}
                                                </td>

                                                <td>
                                                    {getHolderName(certificate)}
                                                </td>

                                                <td>
                                                    <span className="category-label">
                                                        {getCategoryName(
                                                            certificate.category
                                                        )}
                                                    </span>
                                                </td>

                                                <td>
                                                    {getCertificateDetail(certificate)}
                                                </td>

                                                <td>
                                                    {formatDate(certificate.issue_date)}
                                                </td>

                                                <td>
                                                    {formatDate(certificate.expiry_date)}
                                                </td>

                                                <td>
                                                    <span
                                                        className={`manage-status ${
                                                            certificate.status?.toLowerCase()
                                                        }`}
                                                    >
                                                        {certificate.status || "Unknown"}
                                                    </span>
                                                </td>

                                                <td className="manage-action-cell">

                                                    <button
                                                        className="manage-edit-button"
                                                        title="Edit certificate"
                                                        onClick={() =>
                                                            handleEdit(certificate.id)
                                                        }
                                                    >
                                                        <Pencil size={15} />
                                                        Edit
                                                    </button>

                                                    <button
                                                        className="manage-delete-button"
                                                        title="Delete certificate"
                                                        disabled={
                                                            deletingId === certificate.id
                                                        }
                                                        onClick={() =>
                                                            handleDelete(
                                                                certificate.id,
                                                                certificate.certificate_id
                                                            )
                                                        }
                                                    >
                                                        <Trash2 size={15} />

                                                        {deletingId === certificate.id
                                                            ? "Deleting..."
                                                            : "Delete"}
                                                    </button>

                                                </td>

                                            </tr>

                                        ))

                                    )}

                                </tbody>

                            </table>

                        </div>

                        <div className="manage-table-footer">
                            Showing {filteredCertificates.length} of{" "}
                            {certificates.length} certificates
                        </div>

                    </div>

                </section>

            </main>

        </div>
    );
}

export default ManageCertificates;
