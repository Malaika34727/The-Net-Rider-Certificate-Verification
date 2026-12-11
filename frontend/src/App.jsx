
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Global Cursor
import MagneticCursor from "./components/MagneticCursor";

// Client Side
import Home from "./pages/Home";
import VerifyCertificate from "./pages/VerifyCertificate";
import VerificationResult from "./pages/VerificationResult";
import About from "./pages/About";
import Contact from "./pages/Contact";

// Admin Side
import AdminLogin from "./Admin/AdminLogin";
import AdminDashboard from "./Admin/AdminDashboard";
import AddCertificate from "./Admin/AddCertificate";
import ManageCertificates from "./Admin/ManageCertificates";
import EditCertificate from "./Admin/EditCertificate";
import AdminAccountSettings from "./Admin/AdminAccountSettings";

// Protected Route
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
    return (
        <BrowserRouter>

            {/* Global Magnetic Cursor */}
            <MagneticCursor />

            <Routes>

                {/* PUBLIC CLIENT SIDE */}
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />

                <Route
                    path="/verify"
                    element={<VerifyCertificate />}
                />

                <Route
                    path="/verification-result"
                    element={<VerificationResult />}
                />

                {/* ADMIN LOGIN */}
                <Route
                    path="/admin/login"
                    element={<AdminLogin />}
                />

                {/* ADMIN DASHBOARD */}
                <Route
                    path="/admin/dashboard"
                    element={
                        <ProtectedRoute>
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

                {/* ADD CERTIFICATE */}
                <Route
                    path="/admin/add-certificate"
                    element={
                        <ProtectedRoute>
                            <AddCertificate />
                        </ProtectedRoute>
                    }
                />

                {/* MANAGE CERTIFICATES */}
                <Route
                    path="/admin/manage-certificates"
                    element={
                        <ProtectedRoute>
                            <ManageCertificates />
                        </ProtectedRoute>
                    }
                />

                {/* EDIT CERTIFICATE */}
                <Route
                    path="/admin/edit-certificate/:id"
                    element={
                        <ProtectedRoute>
                            <EditCertificate />
                        </ProtectedRoute>
                    }
                />

                {/* ADMIN ACCOUNT SETTINGS */}
                <Route
                    path="/admin/account-settings"
                    element={
                        <ProtectedRoute>
                            <AdminAccountSettings />
                        </ProtectedRoute>
                    }
                />

                {/* PAGE NOT FOUND */}
                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
