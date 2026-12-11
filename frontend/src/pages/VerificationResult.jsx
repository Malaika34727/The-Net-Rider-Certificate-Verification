
import { Link, useLocation, Navigate } from "react-router-dom";
import {
    CheckCircle2,
    XCircle,
    ArrowLeft,
    ShieldCheck,
    CalendarDays,
    User,
    BookOpen,
    Hash,
    Award,
    Clock,
    AlertTriangle,
    Home,
    RefreshCw,
    Printer,
    LockKeyhole
} from "lucide-react";

import "./VerificationResult.css";
import Navbar from "../components/Navbar";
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

    const holderName =
        certificate?.holder_name ||
        certificate?.student_name ||
        "Not specified";

    const certificateStatus =
        certificate?.status || (isValid ? "Valid" : "Not Verified");

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="result-page">

            <Navbar />

            <main className="result-main">

                <div className="result-content">

                    <Link to="/verify" className="result-back">
                        <ArrowLeft size={17} />
                        Verify Another Certificate
                    </Link>

                    <section className="result-card">

                        {/* PRINT HEADER */}
                        <div className="print-only-header">
                            <div className="print-brand">
                                <ShieldCheck size={30} />
                                <div>
                                    <strong>THE NET RIDER</strong>
                                    <span>Certificate Verification System</span>
                                </div>
                            </div>
                            <div className="print-header-line" />
                        </div>

                        {/* RESULT STATUS */}
                        <div
                            className={`result-status-icon ${
                                isValid ? "valid" : "invalid"
                            }`}
                        >
                            {isValid ? (
                                <CheckCircle2 size={43} strokeWidth={1.8} />
                            ) : (
                                <XCircle size={43} strokeWidth={1.8} />
                            )}
                        </div>

                        <span className="result-eyebrow">
                            THE NET RIDER · CERTIFICATE AUTHENTICATION
                        </span>

                        <h1
                            className={
                                isValid
                                    ? "valid-heading"
                                    : "invalid-heading"
                            }
                        >
                            {isValid
                                ? "Certificate Verified!"
                                : "Verification Failed"}
                        </h1>

                        <p className="result-message">
                            {result.message ||
                                (isValid
                                    ? "This certificate is authentic and matches our official records."
                                    : "This certificate could not be verified. Please check the certificate information.")}
                        </p>

                        {/* VALID CERTIFICATE DETAILS */}
                        {isValid && certificate && (
                            <>
                                <div className="result-verified-banner">
                                    <div className="result-verified-shield">
                                        <ShieldCheck size={24} />
                                    </div>

                                    <div>
                                        <strong>Official Record Confirmed</strong>
                                        <span>
                                            This certificate has been successfully
                                            verified by The Net Rider.
                                        </span>
                                    </div>

                                    <CheckCircle2
                                        className="result-banner-check"
                                        size={22}
                                    />
                                </div>

                                <section className="result-details">

                                    <div className="result-details-heading">
                                        <div className="result-details-heading-icon">
                                            <Award size={22} />
                                        </div>

                                        <div>
                                            <h2>Certificate Details</h2>
                                            <p>Official certificate information</p>
                                        </div>
                                    </div>

                                    <div className="result-detail-row">
                                        <div className="result-detail-icon">
                                            <Hash size={19} />
                                        </div>

                                        <div>
                                            <span>Certificate ID</span>
                                            <strong>
                                                {certificate.certificate_id || "Not specified"}
                                            </strong>
                                        </div>
                                    </div>

                                    <div className="result-detail-row">
                                        <div className="result-detail-icon">
                                            <User size={19} />
                                        </div>

                                        <div>
                                            <span>Certificate Holder</span>
                                            <strong>{holderName}</strong>
                                        </div>
                                    </div>

                                    <div className="result-detail-row">
                                        <div className="result-detail-icon">
                                            <BookOpen size={19} />
                                        </div>

                                        <div>
                                            <span>Course / Program</span>
                                            <strong>
                                                {certificate.course_name || "Not specified"}
                                            </strong>
                                        </div>
                                    </div>

                                    <div className="result-detail-row">
                                        <div className="result-detail-icon">
                                            <CalendarDays size={19} />
                                        </div>

                                        <div>
                                            <span>Issue Date</span>
                                            <strong>
                                                {formatDate(certificate.issue_date)}
                                            </strong>
                                        </div>
                                    </div>

                                    <div className="result-detail-row">
                                        <div className="result-detail-icon">
                                            <Clock size={19} />
                                        </div>

                                        <div>
                                            <span>Expiry Date</span>
                                            <strong>
                                                {formatDate(certificate.expiry_date)}
                                            </strong>
                                        </div>
                                    </div>

                                    <div className="result-detail-row result-status-row">
                                        <div className="result-detail-icon">
                                            <ShieldCheck size={19} />
                                        </div>

                                        <div>
                                            <span>Certificate Status</span>
                                            <strong className="result-active">
                                                {certificateStatus}
                                            </strong>
                                        </div>
                                    </div>

                                </section>

                                <div className="print-verification-note">
                                    This record was verified through The Net Rider's
                                    official Certificate Verification System.
                                </div>
                            </>
                        )}

                        {/* INVALID CERTIFICATE INFORMATION */}
                        {!isValid && (
                            <div className="result-invalid-info">

                                <div className="result-invalid-heading">
                                    <AlertTriangle size={21} />
                                    <strong>Certificate Not Verified</strong>
                                </div>

                                <p>
                                    The certificate information could not be
                                    confirmed. Please double-check the
                                    Certificate ID and try again. If you believe
                                    this is an error, contact The Net Rider.
                                </p>

                            </div>
                        )}

                        {/* ACTION BUTTONS */}
                        <div className="result-actions">

                            {isValid && certificate && (
                                <button
                                    type="button"
                                    className="result-print-button"
                                    onClick={handlePrint}
                                >
                                    <Printer size={17} />
                                    Print Certificate Details
                                </button>
                            )}

                            <Link to="/verify" className="result-button">
                                <RefreshCw size={17} />
                                Verify Another Certificate
                            </Link>

                            <Link to="/" className="result-home-button">
                                <Home size={17} />
                                Back to Home
                            </Link>

                        </div>

                        <div className="result-security-note">
                            <LockKeyhole size={15} />
                            <span>
                                Verification information is retrieved from
                                The Net Rider's official records.
                            </span>
                        </div>

                    </section>

                </div>

            </main>

            <Footer />

        </div>
    );
}

export default VerificationResult;
