
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    ShieldCheck,
    Search,
    ArrowLeft,
    LockKeyhole,
    CheckCircle2,
    AlertCircle,
    Phone,
    Mail,
    RefreshCw,
    ArrowRight,
    Headset
} from "lucide-react";

import "./VerifyCertificate.css";
import api from "../services/api";
import Loader from "../components/Loader";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const certificateCategories = [
    { value: "student", label: "Student Certificate", prefix: "TNRC" },
    { value: "employee", label: "Employee Certificate", prefix: "TNRE" },
    { value: "internship", label: "Internship Certificate", prefix: "TNRI" },
    { value: "university", label: "University Student Certificate", prefix: "TNRU" },
    { value: "seminar", label: "Institute Seminar Certificate", prefix: "TNRS" }
];

function VerifyCertificate() {
    const navigate = useNavigate();

    const [category, setCategory] = useState("");
    const [certificateId, setCertificateId] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [notFound, setNotFound] = useState(false);

    const handleVerify = async (e) => {
        e.preventDefault();

        if (!category) {
            setError("Please select your certificate category.");
            return;
        }

        if (!certificateId.trim()) {
            setError("Please enter your certificate ID.");
            return;
        }

        const selectedCategory = certificateCategories.find(
            (item) => item.value === category
        );

        const formattedId = certificateId.trim().toUpperCase();

        if (!formattedId.startsWith(`${selectedCategory.prefix}-`)) {
            setError(
                `The selected category requires a certificate ID starting with ${selectedCategory.prefix}-.`
            );
            return;
        }

        setLoading(true);
        setError("");
        setNotFound(false);

        try {
            // Keep the loader visible for at least 900ms.
            const requestPromise = api
                .get(
                    `/certificates/verify/${encodeURIComponent(formattedId)}`
                )
                .then((response) => ({ response }))
                .catch((error) => ({ error }));

            await new Promise((resolve) => setTimeout(resolve, 900));

            const outcome = await requestPromise;

            if (outcome.error) {
                throw outcome.error;
            }

            navigate("/verification-result", {
                state: { result: outcome.response.data }
            });
        } catch (err) {
            const status = err.response?.status;
            const serverMessage =
                err.response?.data?.message ||
                err.response?.data?.error ||
                "";

            const isCertificateNotFound =
                status === 404 ||
                /certificate.*not found|not found/i.test(serverMessage);

            if (isCertificateNotFound) {
                setNotFound(true);
            } else if (err.response) {
                navigate("/verification-result", {
                    state: { result: err.response.data }
                });
            } else {
                setError(
                    "Unable to connect to the server. Please check your connection and try again."
                );
            }
        } finally {
            setLoading(false);
        }
    };

    const handleTryAgain = () => {
        setNotFound(false);
        setCertificateId("");
        setError("");
    };

    return (
        <div className="verify-page">

            {loading && (
                <Loader text="Verifying your certificate..." />
            )}

            <Navbar />

            <main className="verify-main">
                <div className="verify-content">

                    {notFound ? (
                        <section className="verify-not-found">

                            <div className="not-found-decoration not-found-decoration-one" />
                            <div className="not-found-decoration not-found-decoration-two" />

                            <div className="not-found-icon">
                                <AlertCircle size={43} strokeWidth={1.7} />
                            </div>

                            <span className="not-found-eyebrow">
                                VERIFICATION UNSUCCESSFUL
                            </span>

                            <h1>
                                Certificate <span>Not Found</span>
                            </h1>

                            <p className="not-found-description">
                                We couldn't find a certificate matching the ID
                                you entered. The certificate ID may be incorrect
                                or the record may not be available in our
                                verification system.
                            </p>

                            <div className="not-found-id">
                                <span>Selected Category</span>
                                <strong>
                                    {certificateCategories.find(
                                        (item) => item.value === category
                                    )?.label}
                                </strong>

                                <span>Entered Certificate ID</span>
                                <strong>{certificateId.trim().toUpperCase()}</strong>
                            </div>

                            <div className="not-found-help">
                                <div className="not-found-help-icon">
                                    <Headset size={22} />
                                </div>

                                <div>
                                    <h2>Need Help?</h2>
                                    <p>
                                        Please double-check your certificate ID.
                                        If you still need assistance, contact
                                        The Net Rider support team.
                                    </p>
                                </div>
                            </div>

                            <div className="not-found-contact">

                                <a href="tel:03339991018">
                                    <span className="not-found-contact-icon">
                                        <Phone size={18} />
                                    </span>
                                    <span>
                                        <small>Call Us</small>
                                        <strong>03339991018</strong>
                                    </span>
                                </a>

                                <a href="mailto:thenetrider295@gmail.com">
                                    <span className="not-found-contact-icon">
                                        <Mail size={18} />
                                    </span>
                                    <span>
                                        <small>Email Us</small>
                                        <strong>thenetrider295@gmail.com</strong>
                                    </span>
                                </a>

                            </div>

                            <div className="not-found-actions">
                                <button
                                    type="button"
                                    className="verify-try-again-btn"
                                    onClick={handleTryAgain}
                                >
                                    <RefreshCw size={17} />
                                    Try Again
                                </button>

                                <a
                                    href="https://thenetrider.com/contact/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="verify-contact-btn"
                                >
                                    Contact Us
                                    <ArrowRight size={17} />
                                </a>
                            </div>

                            <Link to="/" className="not-found-home-link">
                                <ArrowLeft size={16} />
                                Back to Home
                            </Link>

                        </section>
                    ) : (
                        <>
                            <Link to="/" className="verify-back-link">
                                <ArrowLeft size={17} />
                                Back to Home
                            </Link>

                            <div className="verify-heading">

                                <div className="verify-heading-icon">
                                    <ShieldCheck size={35} />
                                    <span className="verify-icon-glow" />
                                </div>

                                <span className="verify-eyebrow">
                                    THE NET RIDER · CERTIFICATE AUTHENTICATION
                                </span>

                                <h1>
                                    Verify Your
                                    <span> Certificate.</span>
                                </h1>

                                <p>
                                    Enter your certificate category and
                                    certificate ID below to check its
                                    authenticity through The Net Rider's
                                    official verification system.
                                </p>

                            </div>

                            <div className="verify-card">

                                <div className="verify-card-top">
                                    <div className="verify-card-icon">
                                        <Search size={24} />
                                    </div>

                                    <div>
                                        <h2>Certificate Verification</h2>
                                        <p>
                                            Select category and enter your unique ID
                                        </p>
                                    </div>
                                </div>

                                <form onSubmit={handleVerify}>

                                    <label htmlFor="certificateCategory">
                                        Certificate Category
                                    </label>

                                    <div className="verify-select-wrapper">
                                        <select
                                            id="certificateCategory"
                                            value={category}
                                            onChange={(e) => {
                                                setCategory(e.target.value);
                                                setError("");
                                            }}
                                            disabled={loading}
                                            required
                                        >
                                            <option value="">
                                                Select Certificate Category
                                            </option>

                                            {certificateCategories.map((item) => (
                                                <option
                                                    key={item.value}
                                                    value={item.value}
                                                >
                                                    {item.label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <label htmlFor="certificateId">
                                        Certificate ID
                                    </label>

                                    <div className="verify-input-wrapper">
                                        <input
                                            type="text"
                                            id="certificateId"
                                            placeholder={
                                                category
                                                    ? `e.g. ${certificateCategories.find(
                                                        (item) => item.value === category
                                                    )?.prefix}-2026-0001`
                                                    : "Select category first"
                                            }
                                            value={certificateId}
                                            onChange={(e) => {
                                                setCertificateId(e.target.value);
                                                setError("");
                                            }}
                                            disabled={loading || !category}
                                            autoComplete="off"
                                            aria-describedby={
                                                error ? "verify-error" : undefined
                                            }
                                        />
                                    </div>

                                    {error && (
                                        <div
                                            className="verify-error"
                                            id="verify-error"
                                            role="alert"
                                        >
                                            <AlertCircle size={16} />
                                            <span>{error}</span>
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        className="verify-submit-btn"
                                        disabled={loading}
                                    >
                                        <Search size={18} />
                                        {loading
                                            ? "Verifying..."
                                            : "Verify Certificate"}
                                    </button>

                                </form>

                                <div className="verify-security-note">
                                    <LockKeyhole size={16} />
                                    <span>
                                        Your verification request is securely processed.
                                    </span>
                                </div>

                            </div>

                            <div className="verify-info">

                                <div className="verify-info-icon">
                                    <CheckCircle2 size={22} />
                                </div>

                                <div>
                                    <h3>Quick and Reliable Verification</h3>
                                    <p>
                                        The Net Rider checks your certificate
                                        against available official records
                                        to provide its verification status.
                                    </p>
                                </div>

                            </div>
                        </>
                    )}

                </div>
            </main>

            <Footer />

        </div>
    );
}

export default VerifyCertificate;
