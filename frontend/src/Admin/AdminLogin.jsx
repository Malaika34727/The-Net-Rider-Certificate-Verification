import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, ArrowRight } from "lucide-react";
import api from "../services/api";
import "./AdminLogin.css";

function AdminLogin() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!formData.email || !formData.password) {
            setError("Please enter your email and password.");
            return;
        }

        try {
            setLoading(true);
            const response = await api.post("/auth/login", formData);
            localStorage.setItem("proofmark_token", response.data.token);
            localStorage.setItem("proofmark_admin", JSON.stringify(response.data.admin));
            navigate("/admin/dashboard");
        } catch (err) {
            setError(err.response?.data?.message || "Login failed. Please check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="login-page">
            
            {/* LEFT BRAND SECTION */}
            <section className="login-brand-section">
                <div className="brand-top">
                    {/* New custom logo wrapper with a glow effect */}
                    <div className="logo-glow-wrapper">
                        <img src="/logo.png" alt="Proofmark Logo" className="brand-logo-img" />
                    </div>
                </div>

                <div className="brand-content">
                    <span className="brand-eyebrow">
                        <span className="eyebrow-line"></span>
                        TRUST. VERIFY. PROTECT.
                    </span>

                    <h1>
                        Every Certificate.<br />
                        <span>A Trusted Proof.</span>
                    </h1>

                    <p>
                        A smarter way to manage, protect and verify
                        academic certificates with absolute confidence.
                    </p>

                    <div className="brand-features">
                        <div className="brand-feature">
                            <span className="feature-icon">
                                <ShieldCheck size={22} />
                            </span>
                            <div>
                                <strong>Secure Verification</strong>
                                <small>Reliable certificate validation</small>
                            </div>
                        </div>

                        <div className="brand-feature">
                            <span className="feature-icon">
                                <LockKeyhole size={22} />
                            </span>
                            <div>
                                <strong>Protected Access</strong>
                                <small>Authorized administration only</small>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="brand-footer">
                    <span>© 2026 Proofmark</span>
                    <span className="footer-divider"></span>
                    <span>Certificate Verification System</span>
                </div>
            </section>

            {/* RIGHT LOGIN SECTION */}
            <section className="login-form-section">
                <div className="login-card">
                    <div className="login-heading">
                        <span className="welcome-label">ADMINISTRATOR PORTAL</span>
                        <h2>Welcome back</h2>
                        <p>Sign in to access your Proofmark dashboard.</p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <div className="input-wrapper">
                                <Mail size={20} className="input-icon" />
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    placeholder="admin@proofmark.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    autoComplete="off"
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">Password</label>
                            <div className="input-wrapper">
                                <LockKeyhole size={20} className="input-icon" />
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    autoComplete="new-password"
                                    required
                                />
                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        {error && <div className="login-error">{error}</div>}

                        <button type="submit" className="login-submit" disabled={loading}>
                            <span>{loading ? "Authenticating..." : "Sign In to Dashboard"}</span>
                            {!loading && <ArrowRight size={20} />}
                            {loading && <span className="login-spinner"></span>}
                        </button>
                    </form>

                    <div className="login-security">
                        <LockKeyhole size={16} />
                        <span>Your session is protected with secure authentication.</span>
                    </div>
                </div>

                <div className="form-bottom">
                    <span>PROOFMARK</span>
                    <span>BUILT FOR TRUST & AUTHENTICITY</span>
                </div>
            </section>

        </main>
    );
}

export default AdminLogin;