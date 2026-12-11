
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck, Search, ArrowLeft, LockKeyhole } from "lucide-react";
import api from "../services/api";
import "./VerifyCertificate.css";
import Footer from "../components/Footer";

function VerifyCertificate() {
    const [certificateId, setCertificateId] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleVerify = async (e) => {
        e.preventDefault();

        const enteredId = certificateId.trim();

        if (!enteredId) {
            setError("Please enter your Certificate ID.");
            return;
        }

        try {
            setLoading(true);
            setError("");

            const response = await api.get(
                `/certificates/verify/${encodeURIComponent(enteredId)}`
            );

            navigate("/verification-result", {
                state: { result: response.data }
            });

        } catch (err) {
            if (err.response) {
                navigate("/verification-result", {
                    state: {
                        result: err.response.data || {
                            valid: false,
                            message: "Certificate not found."
                        }
                    }
                });
            } else {
                setError(
                    "Unable to connect to the server. Please make sure the backend is running."
                );
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="verify-page">

            <header className="verify-header">
                <Link to="/" className="verify-logo">
                    <img src="/logo.png" alt="Proofmark Logo" />
                    <span>PROOFMARK</span>
                </Link>

                <Link to="/" className="verify-home-link">
                    <ArrowLeft size={17} />
                    Back to Home
                </Link>
            </header>

            <main className="verify-main">

                <div className="verify-breadcrumb">
                    <Link to="/">Home</Link>
                    <span>/</span>
                    <span>Verify Certificate</span>
                </div>

                <section className="verify-content">

                    <div className="verify-icon">
                        <ShieldCheck size={38} strokeWidth={1.7} />
                    </div>

                    <span className="verify-eyebrow">
                        TRUSTED CERTIFICATE VERIFICATION
                    </span>

                    <h1>
                        Verify Your <span>Certificate</span>
                    </h1>

                    <p className="verify-description">
                        Confirm the authenticity of your certificate
                        through our secure verification system.
                    </p>

                    <form className="verify-form" onSubmit={handleVerify}>

                        <label htmlFor="certificateId">
                            Certificate ID
                        </label>

                        <div className="verify-input-wrapper">
                            <Search size={19} />

                            <input
                                type="text"
                                id="certificateId"
                                placeholder="e.g. PM-2026-001"
                                value={certificateId}
                                onChange={(e) => {
                                    setCertificateId(e.target.value);
                                    setError("");
                                }}
                            />
                        </div>

                        {error && (
                            <p className="verify-error">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            className="verify-submit"
                            disabled={loading}
                        >
                            {loading ? (
                                "Verifying..."
                            ) : (
                                <>
                                    Verify Certificate
                                    <Search size={18} />
                                </>
                            )}
                        </button>

                    </form>

                    <div className="verify-security">
                        <LockKeyhole size={16} />
                        <span>
                            Secure verification powered by Proofmark
                        </span>
                    </div>

                </section>

                <section className="verify-info">

                    <div className="verify-info-item">
                        <ShieldCheck size={22} />
                        <div>
                            <h3>Authentic Verification</h3>
                            <p>Check certificate authenticity.</p>
                        </div>
                    </div>

                    <div className="verify-info-item">
                        <LockKeyhole size={22} />
                        <div>
                            <h3>Secure System</h3>
                            <p>Your verification is securely processed.</p>
                        </div>
                    </div>

                    <div className="verify-info-item">
                        <Search size={22} />
                        <div>
                            <h3>Quick Results</h3>
                            <p>Get certificate details instantly.</p>
                        </div>
                    </div>

                </section>

            </main>

            <Footer />

        </div>
    );
}

export default VerifyCertificate;
