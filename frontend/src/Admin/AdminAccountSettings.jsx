
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    User,
    Mail,
    Lock,
    ShieldCheck,
    Save,
    ArrowLeft,
    Eye,
    EyeOff,
    CheckCircle,
    AlertCircle
} from "lucide-react";

import api from "../services/api";
import "./AdminAccountSettings.css";

function AdminAccountSettings() {
    const navigate = useNavigate();

    const savedAdmin = JSON.parse(
        localStorage.getItem("proofmark_admin") || "{}"
    );

    const [email, setEmail] = useState(savedAdmin.email || "");
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        if (!email.trim() || !currentPassword) {
            setError("Email and current password are required.");
            return;
        }

        if (newPassword && newPassword.length < 8) {
            setError("New password must contain at least 8 characters.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setError("New password and confirm password do not match.");
            return;
        }

        setLoading(true);

        try {
            const response = await api.put("/auth/update-account", {
                email: email.trim(),
                currentPassword,
                newPassword
            });

            // Save updated token and admin information
            localStorage.setItem(
                "proofmark_token",
                response.data.token
            );

            localStorage.setItem(
                "proofmark_admin",
                JSON.stringify(response.data.admin)
            );

            setEmail(response.data.admin.email);
            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");

            setMessage(
                "Your account details have been updated successfully."
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update account. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="account-settings-page">

            <div className="account-settings-container">

                <button
                    className="account-back-btn"
                    onClick={() => navigate("/admin/dashboard")}
                >
                    <ArrowLeft size={17} />
                    Back to Dashboard
                </button>

                <div className="account-settings-heading">
                    <div className="account-heading-icon">
                        <ShieldCheck size={27} />
                    </div>

                    <div>
                        <p>ADMINISTRATION</p>
                        <h1>Account Settings</h1>
                        <span>
                            Manage your administrator login details.
                        </span>
                    </div>
                </div>

                <div className="account-settings-card">

                    <div className="account-card-heading">
                        <div>
                            <h2>Login Information</h2>
                            <p>
                                Update your registered email and password.
                            </p>
                        </div>

                        <div className="account-secure-label">
                            <ShieldCheck size={15} />
                            Secure
                        </div>
                    </div>

                    {message && (
                        <div className="account-message success">
                            <CheckCircle size={18} />
                            {message}
                        </div>
                    )}

                    {error && (
                        <div className="account-message error">
                            <AlertCircle size={18} />
                            {error}
                        </div>
                    )}

                    <form
                        className="account-settings-form"
                        onSubmit={handleSubmit}
                    >

                        <div className="account-field">
                            <label>Admin Name</label>

                            <div className="account-input-wrapper disabled">
                                <User size={18} />

                                <input
                                    type="text"
                                    value={savedAdmin.username || ""}
                                    disabled
                                />
                            </div>

                            <small>
                                Your administrator name is currently read-only.
                            </small>
                        </div>

                        <div className="account-field">
                            <label>New Login Email</label>

                            <div className="account-input-wrapper">
                                <Mail size={18} />

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your institute Gmail"
                                    required
                                />
                            </div>
                        </div>

                        <div className="account-divider">
                            <span>VERIFY YOUR IDENTITY</span>
                        </div>

                        <div className="account-field">
                            <label>Current Password</label>

                            <div className="account-input-wrapper">
                                <Lock size={18} />

                                <input
                                    type={showCurrent ? "text" : "password"}
                                    value={currentPassword}
                                    onChange={(e) =>
                                        setCurrentPassword(e.target.value)
                                    }
                                    placeholder="Enter your current password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="account-eye-btn"
                                    onClick={() =>
                                        setShowCurrent(!showCurrent)
                                    }
                                >
                                    {showCurrent
                                        ? <EyeOff size={18} />
                                        : <Eye size={18} />}
                                </button>
                            </div>

                            <small>
                                Required to save any account changes.
                            </small>
                        </div>

                        <div className="account-divider">
                            <span>CHANGE PASSWORD</span>
                        </div>

                        <div className="account-field">
                            <label>New Password</label>

                            <div className="account-input-wrapper">
                                <Lock size={18} />

                                <input
                                    type={showNew ? "text" : "password"}
                                    value={newPassword}
                                    onChange={(e) =>
                                        setNewPassword(e.target.value)
                                    }
                                    placeholder="Enter new password (optional)"
                                    minLength={8}
                                />

                                <button
                                    type="button"
                                    className="account-eye-btn"
                                    onClick={() => setShowNew(!showNew)}
                                >
                                    {showNew
                                        ? <EyeOff size={18} />
                                        : <Eye size={18} />}
                                </button>
                            </div>

                            <small>
                                Leave empty if you only want to change your email.
                            </small>
                        </div>

                        <div className="account-field">
                            <label>Confirm New Password</label>

                            <div className="account-input-wrapper">
                                <Lock size={18} />

                                <input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) =>
                                        setConfirmPassword(e.target.value)
                                    }
                                    placeholder="Confirm your new password"
                                    minLength={8}
                                />
                            </div>
                        </div>

                        <div className="account-form-footer">
                            <button
                                type="button"
                                className="account-cancel-btn"
                                onClick={() =>
                                    navigate("/admin/dashboard")
                                }
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="account-save-btn"
                                disabled={loading}
                            >
                                <Save size={17} />
                                {loading
                                    ? "Saving Changes..."
                                    : "Save Changes"}
                            </button>
                        </div>

                    </form>
                </div>

                <div className="account-security-note">
                    <ShieldCheck size={18} />

                    <p>
                        Your password is securely hashed before being stored
                        in the database. Never share your login credentials.
                    </p>
                </div>

            </div>
        </div>
    );
}

export default AdminAccountSettings;
