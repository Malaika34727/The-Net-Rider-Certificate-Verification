
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    LayoutDashboard,
    Award,
    PlusCircle,
    Users,
    LogOut,
    Menu,
    X,
    ShieldCheck,
    RefreshCw
} from "lucide-react";

import api from "../services/api";
import "./AdminDashboard.css";

function AdminDashboard() {
    const navigate = useNavigate();

    const [certificates, setCertificates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    const [sidebarOpen, setSidebarOpen] = useState(false);

    // Sorting state
    const [sortOrder, setSortOrder] = useState("newest");

    const admin = JSON.parse(
        localStorage.getItem("proofmark_admin") || "{}"
    );

    // FETCH CERTIFICATES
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

    // SORT CERTIFICATES
    const sortedCertificates = useMemo(() => {
        return [...certificates].sort((a, b) => {
            const dateA = a.created_at
                ? new Date(a.created_at).getTime()
                : Number(a.id);

            const dateB = b.created_at
                ? new Date(b.created_at).getTime()
                : Number(b.id);

            if (sortOrder === "newest") {
                return dateB - dateA;
            }

            return dateA - dateB;
        });
    }, [certificates, sortOrder]);

    // STATISTICS
    const totalCertificates = certificates.length;

    const activeCertificates = certificates.filter(
        (certificate) => certificate.status === "Active"
    ).length;

    const revokedCertificates = certificates.filter(
        (certificate) => certificate.status === "Revoked"
    ).length;

    // FORMAT DATE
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

    // LOGOUT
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
                        className="nav-item active"
                        onClick={() => {
                            navigate("/admin/dashboard");
                            setSidebarOpen(false);
                        }}
                    >
                        <LayoutDashboard size={19} />
                        <span>Dashboard</span>
                    </button>

                    <button
                        className="nav-item"
                        onClick={() => {
                            navigate("/admin/manage-certificates");
                            setSidebarOpen(false);
                        }}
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

                {/* SIDEBAR BOTTOM */}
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

                {/* HEADER */}
                <header className="dashboard-header">

                    <button
                        className="mobile-menu-button"
                        onClick={() => setSidebarOpen(true)}
                        aria-label="Open menu"
                    >
                        <Menu size={24} />
                    </button>

                    <div>
                        <h1>Dashboard</h1>

                        <p>
                            Welcome back to your administration panel.
                        </p>
                    </div>

                    <div className="header-security">
                        <ShieldCheck size={19} />
                        <span>Secure Admin Panel</span>
                    </div>

                </header>

                {/* DASHBOARD CONTENT */}
                <section className="dashboard-content">

                    {/* WELCOME BANNER */}
                    <div className="welcome-banner">

                        <div className="welcome-text">

                            <span className="welcome-tag">
                                PROOFMARK ADMINISTRATION
                            </span>

                            <h2>
                                Welcome back, {admin.username || "Admin"}!
                            </h2>

                            <p>
                                Manage, monitor and verify certificate records
                                from one secure dashboard.
                            </p>

                        </div>

                        <div className="welcome-icon">
                            <Award size={62} />
                        </div>

                    </div>

                    {/* STATISTICS */}
                    <div className="stats-grid">

                        {/* TOTAL */}
                        <div className="stat-card">

                            <div className="stat-icon blue">
                                <Award size={27} />
                            </div>

                            <div className="stat-info">
                                <span>Total Certificates</span>

                                <h3>
                                    {loading ? "..." : totalCertificates}
                                </h3>

                                <p>All registered certificates</p>
                            </div>

                        </div>

                        {/* ACTIVE */}
                        <div className="stat-card">

                            <div className="stat-icon gold">
                                <ShieldCheck size={27} />
                            </div>

                            <div className="stat-info">
                                <span>Active Certificates</span>

                                <h3>
                                    {loading ? "..." : activeCertificates}
                                </h3>

                                <p>Currently valid records</p>
                            </div>

                        </div>

                        {/* REVOKED */}
                        <div className="stat-card">

                            <div className="stat-icon red">
                                <Users size={27} />
                            </div>

                            <div className="stat-info">
                                <span>Revoked Certificates</span>

                                <h3>
                                    {loading ? "..." : revokedCertificates}
                                </h3>

                                <p>Revoked certificate records</p>
                            </div>

                        </div>

                    </div>

                    {/* RECENT CERTIFICATES */}
                    <div className="dashboard-section">

                        <div className="panel-header">

                            <div>
                                <h3>Recent Certificates</h3>

                                <p>
                                    Latest certificate records from your database
                                </p>
                            </div>

                            <div className="panel-actions">

                                {/* SORTING DROPDOWN */}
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
                                        navigate("/admin/manage-certificates")
                                    }
                                >
                                    View All
                                </button>

                                <button
                                    className="dashboard-refresh"
                                    onClick={fetchCertificates}
                                    disabled={loading}
                                    title="Refresh certificates"
                                >
                                    <RefreshCw size={17} />
                                </button>

                            </div>

                        </div>

                        {/* TABLE */}
                        <div className="table-container">

                            <table className="recent-table">

                                <thead>
                                    <tr>
                                        <th>Certificate ID</th>
                                        <th>Student Name</th>
                                        <th>Course</th>
                                        <th>Issue Date</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {errorMessage ? (

                                        <tr>
                                            <td
                                                colSpan="5"
                                                className="empty-message"
                                            >
                                                {errorMessage}
                                            </td>
                                        </tr>

                                    ) : loading ? (

                                        <tr>
                                            <td
                                                colSpan="5"
                                                className="empty-message"
                                            >
                                                Loading certificates...
                                            </td>
                                        </tr>

                                    ) : sortedCertificates.length === 0 ? (

                                        <tr>
                                            <td
                                                colSpan="5"
                                                className="empty-message"
                                            >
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
                                                        {certificate.student_name}
                                                    </td>

                                                    <td>
                                                        {certificate.course_name}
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
                                                            {certificate.status}
                                                        </span>
                                                    </td>

                                                </tr>

                                            ))

                                    )}

                                </tbody>

                            </table>

                        </div>

                        {/* TABLE FOOTER */}
                        {!loading && !errorMessage && (
                            <div className="table-footer">
                                Showing {Math.min(sortedCertificates.length, 6)} of{" "}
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
