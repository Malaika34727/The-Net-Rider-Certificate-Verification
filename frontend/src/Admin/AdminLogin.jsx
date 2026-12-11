
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck, Eye, EyeOff, Mail, Lock, User, ArrowRight } from "lucide-react";
import api from "../services/api";
import "./AdminLogin.css";

function AdminLogin() {
    const navigate = useNavigate();

    const [isRegister, setIsRegister] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const endpoint = isRegister
                ? "/auth/register"
                : "/auth/login";

            const payload = isRegister
                ? form
                : { email: form.email, password: form.password };

            const response = await api.post(endpoint, payload);

            localStorage.setItem("proofmark_token", response.data.token);
            localStorage.setItem(
                "proofmark_admin",
                JSON.stringify(response.data.admin)
            );

            navigate("/admin/dashboard");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-auth-page">
            <div className="admin-auth-card">

                <div className="admin-auth-brand">
                    <div className="admin-auth-logo">
                        <ShieldCheck size={30} />
                    </div>
                    <span>THE NET RIDER</span>
                    <small>Certificate Verification System</small>
                </div>

                <div className="admin-auth-heading">
                    <p className="admin-auth-eyebrow">
                        ADMINISTRATION PORTAL
                    </p>

                    <h1>
                        {isRegister ? "Create Admin Account" : "Welcome Back"}
                    </h1>

                    <p>
                        {isRegister
                            ? "Create your institute administrator account."
                            : "Sign in to manage your certificate records."}
                    </p>
                </div>

                {error && (
                    <div className="admin-auth-error">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="admin-auth-form">

                    {isRegister && (
                        <div className="admin-auth-field">
                            <label>Admin Name</label>
                            <div className="admin-auth-input-wrap">
                                <User size={18} />
                                <input
                                    type="text"
                                    name="username"
                                    placeholder="Enter admin name"
                                    value={form.username}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                    )}

                    <div className="admin-auth-field">
                        <label>Gmail / Email Address</label>
                        <div className="admin-auth-input-wrap">
                            <Mail size={18} />
                            <input
                                type="email"
                                name="email"
                                placeholder="Enter institute email"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="admin-auth-field">
                        <label>Password</label>
                        <div className="admin-auth-input-wrap">
                            <Lock size={18} />
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Enter password"
                                value={form.password}
                                onChange={handleChange}
                                minLength={8}
                                required
                            />
                            <button
                                type="button"
                                className="admin-auth-eye"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword
                                    ? <EyeOff size={18} />
                                    : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    {isRegister && (
                        <div className="admin-auth-field">
                            <label>Confirm Password</label>
                            <div className="admin-auth-input-wrap">
                                <Lock size={18} />
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    placeholder="Confirm your password"
                                    value={form.confirmPassword}
                                    onChange={handleChange}
                                    minLength={8}
                                    required
                                />
                            </div>
                        </div>
                    )}

                    <button
                        type="submit"
                        className="admin-auth-submit"
                        disabled={loading}
                    >
                        {loading
                            ? "Please wait..."
                            : isRegister
                                ? "Create Account"
                                : "Login to Dashboard"}

                        {!loading && <ArrowRight size={18} />}
                    </button>
                </form>

                <div className="admin-auth-switch">
                    {isRegister ? (
                        <>
                            Already have an account?
                            <button onClick={() => {
                                setIsRegister(false);
                                setError("");
                            }}>
                                Login
                            </button>
                        </>
                    ) : (
                        <>
                            Don't have an account?
                            <button onClick={() => {
                                setIsRegister(true);
                                setError("");
                            }}>
                                Create it
                            </button>
                        </>
                    )}
                </div>

                <div className="admin-auth-footer">
                    <ShieldCheck size={15} />
                    Secure Administrator Access
                </div>

                <Link to="/" className="admin-auth-home">
                    Back to Website
                </Link>
            </div>
        </div>
    );
}

export default AdminLogin;
