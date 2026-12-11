
import { Link, useLocation, Navigate } from "react-router-dom";
import {
    CheckCircle2,
    XCircle,
    ArrowLeft,
    ShieldCheck,
    CalendarDays,
    User,
    BookOpen,
    Hash
} from "lucide-react";
import "./VerificationResult.css";
import Footer from "../components/Footer";

function VerificationResult() {
    const location = useLocation();
    const result = location.state?.result;

    if (!result) {
        return <Navigate to="/verify" replace />;
    }

    const certificate = result.certificate;
    const isValid = result.valid === true;

    const formatDate = (date) => {
        if (!date) return "Not specified";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return date;
        }

        return parsedDate.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        });
    };

    return (
        <div className="result-page">

            <header className="result-header">
                <Link to="/" className="result-logo">
                    <img src="/logo.png" alt="Proofmark Logo" />
                    <span>PROOFMARK</span>
                </Link>

                <Link to="/verify" className="result-back">
                    <ArrowLeft size={17} />
                    Verify Another
                </Link>
            </header>

            <main className="result-main">

                <div className="result-card">

                    <div className={`result-status-icon ${isValid ? "valid" : "invalid"}`}>
                        {isValid ? (
                            <CheckCircle2 size={42} />
                        ) : (
                            <XCircle size={42} />
                        )}
                    </div>

                    <span className="result-eyebrow">
                        CERTIFICATE VERIFICATION RESULT
                    </span>

                    <h1 className={isValid ? "valid-heading" : "invalid-heading"}>
                        {isValid ? "Certificate Verified!" : "Verification Failed"}
                    </h1>

                    <p className="result-message">
                        {result.message ||
                            (isValid
                                ? "This certificate is authentic."
                                : "This certificate could not be verified.")}
                    </p>

                    {isValid && certificate && (
                        <section className="result-details">

                            <div className="result-details-heading">
                                <ShieldCheck size={21} />
                                <h2>Certificate Details</h2>
                            </div>

                            <div className="result-detail-row">
                                <Hash size={18} />
                                <div>
                                    <span>Certificate ID</span>
                                    <strong>{certificate.certificate_id}</strong>
                                </div>
                            </div>

                            <div className="result-detail-row">
                                <User size={18} />
                                <div>
                                    <span>Student Name</span>
                                    <strong>{certificate.student_name}</strong>
                                </div>
                            </div>

                            <div className="result-detail-row">
                                <BookOpen size={18} />
                                <div>
                                    <span>Course Name</span>
                                    <strong>{certificate.course_name}</strong>
                                </div>
                            </div>

                            <div className="result-detail-row">
                                <CalendarDays size={18} />
                                <div>
                                    <span>Issue Date</span>
                                    <strong>{formatDate(certificate.issue_date)}</strong>
                                </div>
                            </div>

                            <div className="result-detail-row">
                                <CalendarDays size={18} />
                                <div>
                                    <span>Expiry Date</span>
                                    <strong>{formatDate(certificate.expiry_date)}</strong>
                                </div>
                            </div>

                            <div className="result-detail-row">
                                <ShieldCheck size={18} />
                                <div>
                                    <span>Status</span>
                                    <strong className="result-active">
                                        {certificate.status}
                                    </strong>
                                </div>
                            </div>

                        </section>
                    )}

                    {!isValid && (
                        <div className="result-invalid-info">
                            <p>
                                Please check the Certificate ID and try again.
                                Make sure you entered the correct ID.
                            </p>
                        </div>
                    )}

                    <Link to="/verify" className="result-button">
                        <ArrowLeft size={18} />
                        Verify Another Certificate
                    </Link>

                </div>

            </main>

           
            <Footer />

        </div>
    );
}

export default VerificationResult;
