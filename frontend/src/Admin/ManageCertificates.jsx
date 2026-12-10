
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
    Users,
    Pencil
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
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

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

    // SEARCH AND FILTER
    const filteredCertificates = useMemo(() => {
        return certificates.filter((certificate) => {
            const search = searchTerm.toLowerCase().trim();

            const matchesSearch =
                certificate.certificate_id?.toLowerCase().includes(search) ||
                certificate.student_name?.toLowerCase().includes(search) ||
                certificate.course_name?.toLowerCase().includes(search);

            const matchesStatus =
                statusFilter === "All" ||
                certificate.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [certificates, searchTerm, statusFilter]);

    // DELETE CERTIFICATE
    const handleDelete = async (id, certificateId) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete certificate ${certificateId}?`
        );

        if (!confirmed) return;

        try {
            setDeletingId(id);

            await api.delete(`/certificates/${id}`);

            setCertificates((previous) =>
                previous.filter((certificate) => certificate.id !== id)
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

    // EDIT CERTIFICATE
    const handleEdit = (id) => {
        navigate(`/admin/edit-certificate/${id}`);
    };

    // LOGOUT
    const handleLogout = () => {
        localStorage.removeItem("proofmark_token");
        localStorage.removeItem("proofmark_admin");

        navigate("/admin/login", { replace: true });
    };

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
                        onClick={() => setSidebarOpen(false)}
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

                {/* PAGE CONTENT */}
                <section className="dashboard-content">

                    {/* PAGE INTRO */}
                    <div className="manage-intro">

                        <div>
                            <span className="manage-eyebrow">
                                CERTIFICATE RECORDS
                            </span>

                            <h2>All Certificates</h2>

                            <p>
                                Manage all certificates stored in your database.
                            </p>
                        </div>

                        <button
                            className="manage-add-button"
                            onClick={() => navigate("/admin/add-certificate")}
                        >
                            <PlusCircle size={18} />
                            Add Certificate
                        </button>

                    </div>

                    {/* SUMMARY CARDS */}
                    <div className="manage-summary">

                        <div className="manage-stat-card total">

                            <div className="manage-stat-icon blue">
                                <Award size={30} />
                            </div>

                            <div className="manage-stat-info">
                                <span>Total Certificates</span>

                                <strong>
                                    {loading ? "..." : certificates.length}
                                </strong>
                            </div>

                        </div>

                        <div className="manage-stat-card active">

                            <div className="manage-stat-icon gold">
                                <ShieldCheck size={30} />
                            </div>

                            <div className="manage-stat-info">
                                <span>Active Certificates</span>

                                <strong>
                                    {loading
                                        ? "..."
                                        : certificates.filter(
                                            (item) => item.status === "Active"
                                        ).length}
                                </strong>
                            </div>

                        </div>

                        <div className="manage-stat-card revoked">

                            <div className="manage-stat-icon red">
                                <Users size={30} />
                            </div>

                            <div className="manage-stat-info">
                                <span>Revoked Certificates</span>

                                <strong>
                                    {loading
                                        ? "..."
                                        : certificates.filter(
                                            (item) => item.status === "Revoked"
                                        ).length}
                                </strong>
                            </div>

                        </div>

                    </div>

                    {/* CERTIFICATE TABLE */}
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
                                <RefreshCw size={16} />
                                Refresh
                            </button>

                        </div>

                        {/* SEARCH AND FILTER */}
                        <div className="manage-toolbar">

                            <div className="manage-search">
                                <Search size={18} />

                                <input
                                    type="text"
                                    placeholder="Search ID, student or course..."
                                    value={searchTerm}
                                    onChange={(event) =>
                                        setSearchTerm(event.target.value)
                                    }
                                />
                            </div>

                            <select
                                className="manage-filter"
                                value={statusFilter}
                                onChange={(event) =>
                                    setStatusFilter(event.target.value)
                                }
                            >
                                <option value="All">All Statuses</option>
                                <option value="Active">Active</option>
                                <option value="Revoked">Revoked</option>
                            </select>

                        </div>

                        {/* ERROR MESSAGE */}
                        {errorMessage && (
                            <div className="manage-error">
                                {errorMessage}
                            </div>
                        )}

                        {/* TABLE */}
                        <div className="manage-table-wrapper">

                            <table className="manage-table">

                                <thead>
                                    <tr>
                                        <th>Certificate ID</th>
                                        <th>Student Name</th>
                                        <th>Course</th>
                                        <th>Issue Date</th>
                                        <th>Expiry Date</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {loading ? (

                                        <tr>
                                            <td colSpan="7" className="manage-empty">
                                                Loading certificate records...
                                            </td>
                                        </tr>

                                    ) : errorMessage ? (

                                        <tr>
                                            <td colSpan="7" className="manage-empty">
                                                Could not load records.
                                            </td>
                                        </tr>

                                    ) : filteredCertificates.length === 0 ? (

                                        <tr>
                                            <td colSpan="7" className="manage-empty">
                                                No matching certificates found.
                                            </td>
                                        </tr>

                                    ) : (

                                        filteredCertificates.map((certificate) => (

                                            <tr key={certificate.id}>

                                                <td className="manage-certificate-id">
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
                                                    {formatDate(certificate.expiry_date)}
                                                </td>

                                                <td>
                                                    <span
                                                        className={`manage-status ${
                                                            certificate.status?.toLowerCase()
                                                        }`}
                                                    >
                                                        {certificate.status}
                                                    </span>
                                                </td>

                                                <td className="manage-action-cell">

                                                    {/* EDIT BUTTON */}
                                                    <button
                                                        className="manage-edit-button"
                                                        title="Edit certificate"
                                                        onClick={() =>
                                                            handleEdit(certificate.id)
                                                        }
                                                    >
                                                        <Pencil size={16} />
                                                        Edit
                                                    </button>

                                                    {/* DELETE BUTTON */}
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
                                                        <Trash2 size={16} />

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

                    </div>

                </section>

            </main>

        </div>
    );
}

export default ManageCertificates;
