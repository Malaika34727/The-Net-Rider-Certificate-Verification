
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AdminLogin from "./Admin/AdminLogin";
import AdminDashboard from "./Admin/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import AddCertificate from "./Admin/AddCertificate";
import ManageCertificates from "./Admin/ManageCertificates";
import EditCertificate from "./Admin/EditCertificate";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/admin/login" replace />} />

                <Route path="/admin/login" element={<AdminLogin />} />

                <Route
                    path="/admin/dashboard"
                    element={
                        <ProtectedRoute>
                            <AdminDashboard />
                        </ProtectedRoute>
                    }

                />
                <Route
                    path="/admin/add-certificate"
                    element={
                        <ProtectedRoute>
                            <AddCertificate />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/manage-certificates"
                    element={
                        <ProtectedRoute>
                            <ManageCertificates />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/edit-certificate/:id"
                    element={
                        <ProtectedRoute>
                            <EditCertificate />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
