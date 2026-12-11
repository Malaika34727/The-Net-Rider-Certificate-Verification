
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import api from "../services/api";
import "./AdminSetup.css";

function AdminSetup() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        setupKey: "",
        username: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            setLoading(true);

            const response = await api.post("/auth/setup", {
                setupKey: formData.setupKey,
                username: formData.username,
                email: formData.email,
                password: formData.password
            });

            setMessage(response.data.message);

            setTimeout(() => {
                navigate("/admin/login");
            }, 1500);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Admin setup failed."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="setup-page">
            <form className="setup-card" onSubmit={handleSubmit}>
                <div className="setup-icon">
                    <ShieldCheck size={30} />
                </div>

                <span className="setup-eyebrow">THE NET RIDER</span>
                <h1>Admin Account Setup</h1>
                <p>Create the institute's administrator account.</p>

                {error && <div className="setup-error">{error}</div>}
                {message && <div className="setup-success">{message}</div>}

                <label>One-time Setup Key</label>
                <input
                    type="password"
                    name="setupKey"
                    value={formData.setupKey}
                    onChange={handleChange}
                    placeholder="Enter setup key"
                    required
                />

                <label>Admin Name</label>
                <input
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="The Net Rider Admin"
                    required
                />

                <label>Institute Gmail</label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="institute@gmail.com"
                    required
                />

                <label>Create Website Password</label>
                <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Minimum 8 characters"
                    minLength={8}
                    required
                />

                <label>Confirm Password</label>
                <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm password"
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Creating Account..." : "Create Admin Account"}
                </button>

                <button
                    type="button"
                    className="setup-back"
                    onClick={() => navigate("/admin/login")}
                >
                    Back to Login
                </button>
            </form>
        </div>
    );
}

export default AdminSetup;
