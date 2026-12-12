
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    LayoutDashboard,
    Award,
    PlusCircle,
    LogOut,
    Menu,
    X,
    ShieldCheck,
    RefreshCw,
    Ban,
    Layers,
    Settings
} from "lucide-react";

import api from "../services/api";
import "./AdminDashboard.css";

function AdminDashboard() {
    const navigate = useNavigate();

    const [certificates, setCertificates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [sortOrder, setSortOrder] = useState("newest");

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

    const fetchCertificates = async () => {
        try {
            setLoading(true);
            setErrorMessage("");

            const response = await api.get("/certificates");

            setCertificates(response.data.certificates || []);

        } catch (error) {
            console.error("Dashboard data error:", error);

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

    const sortedCertificates = useMemo(() => {
        return [...certificates].sort((a, b) => {
            const dateA = a.created_at
                ? new Date(a.created_at).getTime()
                : Number(a.id);

            const dateB = b.created_at
                ? new Date(b.created_at).getTime()
                : Number(b.id);

            return sortOrder === "newest"
                ? dateB - dateA
                : dateA - dateB;
        });
    }, [certificates, sortOrder]);

    const totalCertificates = certificates.length;

    const activeCertificates = certificates.filter(
        (certificate) => certificate.status === "Active"
    ).length;

    const revokedCertificates = certificates.filter(
        (certificate) => certificate.status === "Revoked"
    ).length;

    const totalCategories = 5;

    const getHolderName = (certificate) => {
        return (
            certificate.holder_name ||
            certificate.student_name ||
            certificate.employee_name ||
            "—"
        );
    };

    const getCategoryName = (category) => {
        const categories = {
            student: "Student",
            employee: "Employee",
            internship: "Internship",
            university: "University",
            seminar: "Seminar"
        };

        return (
            categories[category?.toLowerCase()] ||
            category ||
            "—"
        );
    };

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

    const navigateTo = (path) => {
        navigate(path);
        setSidebarOpen(false);
    };

    const handleLogout = () => {
        localStorage.removeItem("proofmark_token");
        localStorage.removeItem("proofmark_admin");

        navigate("/admin/login", {
            replace: true
        });
    };

    return (
        <div className="dashboard-layout">

            {sidebarOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar - Logo Removed */}
            <aside
                className={`dashboard-sidebar ${
                    sidebarOpen ? "open" : ""
                }`}
            >

                <div className="sidebar-brand">
                    <div className="sidebar-brand-text">
                        <span className="brand-overline">
                            THE NET RIDER
                        </span>

                        <h2>
                            Admin<span>Panel</span>
                        </h2>

                        <div className="brand-shine-line"></div>
                    </div>

                    <button
                        className="sidebar-close"
                        onClick={() => setSidebarOpen(false)}
                        aria-label="Close menu"
                    >
                        <X size={22} />
                    </button>
                </div>

                <p className="sidebar-label">
                    MAIN MENU
                </p>

                <nav className="sidebar-nav">

                    <button
                        className="nav-item active"
                        onClick={() =>
                            navigateTo("/admin/dashboard")
                        }
                    >
                        <LayoutDashboard size={19} />
                        <span>Dashboard</span>
                    </button>

                    <button
                        className="nav-item"
                        onClick={() =>
                            navigateTo("/admin/manage-certificates")
                        }
                    >
                        <Award size={19} />
                        <span>Manage Certificates</span>
                    </button>

                    <button
                        className="nav-item"
                        onClick={() =>
                            navigateTo("/admin/add-certificate")
                        }
                    >
                        <PlusCircle size={19} />
                        <span>Add Certificate</span>
                    </button>

                    <button
                        className="nav-item"
                        onClick={() =>
                            navigateTo("/admin/account-settings")
                        }
                    >
                        <Settings size={19} />
                        <span>Account Settings</span>
                    </button>

                </nav>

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

            {/* Main Area */}
            <main className="dashboard-main">

                <header className="dashboard-header">

                    <button
                        className="mobile-menu-button"
                        onClick={() => setSidebarOpen(true)}
                        aria-label="Open menu"
                    >
                        <Menu size={24} />
                    </button>

                    <div className="header-title">
                        <h1>Dashboard</h1>

                        <p>
                            Manage your certificate verification system.
                        </p>
                    </div>

                    <div className="header-security">
                        <ShieldCheck size={18} />
                        <span>Secure Admin Panel</span>
                    </div>

                </header>

                <section className="dashboard-content">

                    {/* Welcome Banner */}
                    <div className="welcome-banner">

                        <div className="welcome-text">

                            <span className="welcome-tag">
                                THE NET RIDER | ADMINISTRATION
                            </span>

                            <h2>
                                Welcome to The Net Rider Admin Panel!
                            </h2>

                            <p>
                                Manage, monitor and verify certificate records
                                from your secure administration dashboard.
                            </p>

                        </div>

                        <div className="welcome-icon">
                            <Award size={68} />
                        </div>

                    </div>

                    {/* Statistics */}
                    <div className="stats-grid">

                        <div className="stat-card">
                            <div className="stat-icon navy">
                                <Award size={26} />
                            </div>

                            <div className="stat-info">
                                <span>Total Certificates</span>
                                <h3>{loading ? "..." : totalCertificates}</h3>
                                <p>All registered certificates</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon steel">
                                <ShieldCheck size={26} />
                            </div>

                            <div className="stat-info">
                                <span>Active Certificates</span>
                                <h3>{loading ? "..." : activeCertificates}</h3>
                                <p>Certificates marked active</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon red">
                                <Ban size={26} />
                            </div>

                            <div className="stat-info">
                                <span>Revoked Certificates</span>
                                <h3>{loading ? "..." : revokedCertificates}</h3>
                                <p>Certificates marked revoked</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon silver">
                                <Layers size={26} />
                            </div>

                            <div className="stat-info">
                                <span>Certificate Categories</span>
                                <h3>{totalCategories}</h3>
                                <p>Available certificate types</p>
                            </div>
                        </div>

                    </div>

                    {/* Recent Certificates */}
                    <div className="dashboard-section">

                        <div className="panel-header">

                            <div>
                                <h3>Recent Certificates</h3>

                                <p>
                                    Latest certificate records from your database
                                </p>
                            </div>

                            <div className="panel-actions">

                                <select
                                    className="certificate-sort"
                                    value={sortOrder}
                                    onChange={(event) =>
                                        setSortOrder(event.target.value)
                                    }
                                    aria-label="Sort certificates"
                                >
                                    <option value="newest">
                                        Newest to Oldest
                                    </option>

                                    <option value="oldest">
                                        Oldest to Newest
                                    </option>
                                </select>

                                <button
                                    className="panel-action"
                                    onClick={() =>
                                        navigateTo("/admin/manage-certificates")
                                    }
                                >
                                    View All
                                </button>

                                <button
                                    className="dashboard-refresh"
                                    onClick={fetchCertificates}
                                    disabled={loading}
                                    title="Refresh certificates"
                                    aria-label="Refresh certificates"
                                >
                                    <RefreshCw
                                        size={17}
                                        className={loading ? "refreshing" : ""}
                                    />
                                </button>

                            </div>

                        </div>

                        <div className="table-container">

                            <table className="recent-table">

                                <thead>
                                    <tr>
                                        <th>Certificate ID</th>
                                        <th>Holder Name</th>
                                        <th>Category</th>
                                        <th>Certificate Detail</th>
                                        <th>Issue Date</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {errorMessage ? (

                                        <tr>
                                            <td colSpan="6" className="empty-message">
                                                {errorMessage}
                                            </td>
                                        </tr>

                                    ) : loading ? (

                                        <tr>
                                            <td colSpan="6" className="empty-message">
                                                Loading certificates...
                                            </td>
                                        </tr>

                                    ) : sortedCertificates.length === 0 ? (

                                        <tr>
                                            <td colSpan="6" className="empty-message">
                                                No certificates found.
                                            </td>
                                        </tr>

                                    ) : (

                                        sortedCertificates
                                            .slice(0, 6)
                                            .map((certificate) => (

                                                <tr key={certificate.id}>

                                                    <td className="certificate-id">
                                                        {certificate.certificate_id}
                                                    </td>

                                                    <td>
                                                        {getHolderName(certificate)}
                                                    </td>

                                                    <td>
                                                        <span className="category-label">
                                                            {getCategoryName(certificate.category)}
                                                        </span>
                                                    </td>

                                                    <td>
                                                        {getCertificateDetail(certificate)}
                                                    </td>

                                                    <td>
                                                        {formatDate(certificate.issue_date)}
                                                    </td>

                                                    <td>
                                                        <span
                                                            className={`status-badge ${
                                                                certificate.status?.toLowerCase()
                                                            }`}
                                                        >
                                                            {certificate.status || "Unknown"}
                                                        </span>
                                                    </td>

                                                </tr>

                                            ))

                                    )}

                                </tbody>

                            </table>

                        </div>

                        {!loading && !errorMessage && (
                            <div className="table-footer">
                                Showing{" "}
                                {Math.min(sortedCertificates.length, 6)}
                                {" "}of{" "}
                                {sortedCertificates.length} certificates
                            </div>
                        )}

                    </div>

                </section>

            </main>

        </div>
    );
}

export default AdminDashboard;
