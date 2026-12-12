
import { useEffect, useState } from "react";
import {
    Link,
    useLocation,
    Navigate,
    useSearchParams
} from "react-router-dom";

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
    AlertTriangle,
    Home,
    RefreshCw,
    Printer,
    LockKeyhole,
    Clock,
    Ban,
    Share2,
    Copy,
    Briefcase,
    Users,
    Camera,
    Check,
    GraduationCap
} from "lucide-react";

import "./VerificationResult.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../services/api";

function VerificationResult() {
    const location = useLocation();
    const [searchParams] = useSearchParams();

    const sharedCertificateId = searchParams.get("certificateId");

    const [result, setResult] = useState(
        location.state?.result || null
    );

    const [loading, setLoading] = useState(
        Boolean(sharedCertificateId && !location.state?.result)
    );

    const [shareMessage, setShareMessage] = useState("");

    // FETCH SHARED CERTIFICATE
    useEffect(() => {
        if (!sharedCertificateId || location.state?.result) {
            setLoading(false);
            return;
        }

        const fetchSharedCertificate = async () => {
            try {
                setLoading(true);

                const response = await api.get(
                    `/certificates/verify/${encodeURIComponent(
                        sharedCertificateId.trim().toUpperCase()
                    )}`
                );

                setResult(response.data);
            } catch (error) {
                setResult(
                    error.response?.data || {
                        valid: false,
                        message: "Certificate not found or could not be verified."
                    }
                );
            } finally {
                setLoading(false);
            }
        };

        fetchSharedCertificate();
    }, [sharedCertificateId, location.state]);

    // DATE FORMAT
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

    // LOADING
    if (loading) {
        return (
            <div className="result-page">
                <Navbar />

                <main className="result-main">
                    <div className="result-loading-card">
                        <div className="result-loading-icon">
                            <RefreshCw size={32} />
                        </div>

                        <h2>Verifying Certificate</h2>

                        <p>
                            Please wait while we check this certificate
                            through The Net Rider's official records.
                        </p>
                    </div>
                </main>

                <Footer />
            </div>
        );
    }

    if (!result) {
        return <Navigate to="/verify" replace />;
    }

    const certificate = result.certificate || {};

    const isRevoked =
        result.revoked === true ||
        String(certificate.status || "").trim().toLowerCase() === "revoked";

    const isValid = result.valid === true && !isRevoked;
    const hasCertificate = Boolean(result.certificate);

    const certificateId = certificate.certificate_id || "";

    const isInternship = certificateId.startsWith("TNRI-");
    const isUniversity = certificateId.startsWith("TNRU-");
    const isEmployee = certificateId.startsWith("TNRE-");
    const isSeminar = certificateId.startsWith("TNRS-");

    const holderName =
        certificate.holder_name ||
        certificate.student_name ||
        "Not specified";

    const certificateStatus =
        certificate.status || (isValid ? "Active" : "Not Verified");

    // CATEGORY DETAILS
    const getCertificateField = () => {
        if (certificateId.startsWith("TNRC-")) {
            return {
                label: "Course / Program",
                value: certificate.course_name || "Not specified",
                icon: <BookOpen size={19} />
            };
        }

        if (isEmployee) {
            return {
                label: "Designation",
                value:
                    certificate.designation ||
                    certificate.job_title ||
                    certificate.position ||
                    "Not specified",
                icon: <Briefcase size={19} />
            };
        }

        if (isInternship) {
            return {
                label: "Internship Program",
                value:
                    certificate.internship_role ||
                    certificate.course_name ||
                    certificate.program_name ||
                    "Not specified",
                icon: <GraduationCap size={19} />
            };
        }

        if (isUniversity) {
            return {
                label: "Seminar Attended",
                value:
                    certificate.event_name ||
                    certificate.seminar_name ||
                    certificate.seminar_title ||
                    "Not specified",
                icon: <Award size={19} />
            };
        }

        if (isSeminar) {
            return {
                label: "Seminar Title",
                value:
                    certificate.seminar_title ||
                    certificate.event_name ||
                    certificate.seminar_name ||
                    certificate.course_name ||
                    "Not specified",
                icon: <Award size={19} />
            };
        }

        return {
            label: "Course / Program",
            value: certificate.course_name || "Not specified",
            icon: <BookOpen size={19} />
        };
    };

    const categoryField = hasCertificate
        ? getCertificateField()
        : null;

    // SHARE URL
    const shareUrl = certificateId
        ? `${window.location.origin}/verification-result?certificateId=${encodeURIComponent(
            certificateId
        )}`
        : "";

    const shareText = `Check this certificate issued by The Net Rider. Certificate ID: ${certificateId}. Verification status: ${certificateStatus}.`;

    // COPY LINK
    const handleCopyLink = async () => {
        if (!shareUrl) return;

        try {
            await navigator.clipboard.writeText(shareUrl);
            setShareMessage("Certificate link copied successfully!");
        } catch {
            setShareMessage(
                "Unable to copy automatically. Please copy the link from your browser."
            );
        }
    };

    // FACEBOOK
    const handleFacebookShare = () => {
        if (!shareUrl) return;

        const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
            shareUrl
        )}`;

        window.open(url, "_blank", "noopener,noreferrer");
    };

    // LINKEDIN
    const handleLinkedInShare = () => {
        if (!shareUrl) return;

        const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
            shareUrl
        )}`;

        window.open(url, "_blank", "noopener,noreferrer");
    };

    // NATIVE SHARE
    const handleNativeShare = async () => {
        if (!shareUrl) return;

        if (navigator.share) {
            try {
                await navigator.share({
                    title: "The Net Rider Certificate Verification",
                    text: shareText,
                    url: shareUrl
                });

                setShareMessage("Share menu opened.");
            } catch (error) {
                if (error.name !== "AbortError") {
                    setShareMessage("Unable to open the share menu.");
                }
            }
        } else {
            await handleCopyLink();

            setShareMessage(
                "Link copied! You can paste it into Instagram or another app."
            );
        }
    };

    // PRINT
    const handlePrint = () => {
        window.print();
    };

    const statusTitle = isValid
        ? "Certificate Verified!"
        : isRevoked
            ? "Certificate Revoked!"
            : "Verification Failed";

    const statusDescription = isRevoked
        ? "This certificate exists in The Net Rider's official records, but it has been revoked and is no longer considered valid."
        : result.message ||
            (isValid
                ? "This certificate is authentic and matches our official records."
                : "This certificate could not be verified. Please check the certificate information.");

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

                        {/* BRAND HEADER */}
                        <div className="result-brand-header">
                            <div className="result-brand">
                                <div className="result-logo-box">
                                    <img
                                        src="/logo.png"
                                        alt="The Net Rider Logo"
                                        className="result-logo"
                                    />
                                </div>

                                <div className="result-brand-text">
                                    <h2>THE NET RIDER</h2>
                                    <p>Certificate Verification System</p>
                                </div>
                            </div>

                            <div
                                className={`result-top-status ${
                                    isValid
                                        ? "valid"
                                        : isRevoked
                                            ? "revoked"
                                            : "invalid"
                                }`}
                            >
                                {isValid ? (
                                    <CheckCircle2 size={17} />
                                ) : isRevoked ? (
                                    <Ban size={17} />
                                ) : (
                                    <XCircle size={17} />
                                )}

                                <span>
                                    {isValid
                                        ? "Verified"
                                        : isRevoked
                                            ? "Revoked"
                                            : "Not Verified"}
                                </span>
                            </div>
                        </div>

                        {/* HORIZONTAL RESULT BODY */}
                        <div className="result-horizontal-body">

                            {/* LEFT SIDE */}
                            <div className="result-left-panel">

                                <div
                                    className={`result-status-icon ${
                                        isValid
                                            ? "valid"
                                            : isRevoked
                                                ? "revoked"
                                                : "invalid"
                                    }`}
                                >
                                    {isValid ? (
                                        <CheckCircle2 size={42} />
                                    ) : isRevoked ? (
                                        <Ban size={42} />
                                    ) : (
                                        <XCircle size={42} />
                                    )}
                                </div>

                                <span className="result-eyebrow">
                                    OFFICIAL CERTIFICATE AUTHENTICATION
                                </span>

                                <h1
                                    className={
                                        isValid
                                            ? "valid-heading"
                                            : "invalid-heading"
                                    }
                                >
                                    {statusTitle}
                                </h1>

                                <p className="result-message">
                                    {statusDescription}
                                </p>

                                {isValid && (
                                    <div className="result-verified-banner">
                                        <ShieldCheck size={25} />

                                        <div>
                                            <strong>
                                                Official Record Confirmed
                                            </strong>

                                            <span>
                                                Successfully verified by
                                                The Net Rider.
                                            </span>
                                        </div>
                                    </div>
                                )}

                                {isRevoked && (
                                    <div className="result-invalid-info">
                                        <div className="result-invalid-heading">
                                            <Ban size={19} />
                                            <strong>Certificate Revoked</strong>
                                        </div>

                                        <p>
                                            This certificate has been marked
                                            as revoked by The Net Rider and
                                            cannot be accepted as valid.
                                        </p>
                                    </div>
                                )}

                                {!isValid && !isRevoked && (
                                    <div className="result-invalid-info">
                                        <div className="result-invalid-heading">
                                            <AlertTriangle size={19} />
                                            <strong>Certificate Not Verified</strong>
                                        </div>

                                        <p>
                                            Please double-check the Certificate
                                            ID. If you believe this is an error,
                                            contact The Net Rider.
                                        </p>
                                    </div>
                                )}

                                {hasCertificate && (
                                    <div className="result-holder-card">
                                        <div className="result-holder-icon">
                                            <User size={21} />
                                        </div>

                                        <div>
                                            <span>CERTIFICATE HOLDER</span>
                                            <strong>{holderName}</strong>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* RIGHT SIDE */}
                            {hasCertificate && (
                                <div className="result-right-panel">

                                    <div className="result-details-heading">
                                        <div className="result-details-heading-icon">
                                            <Award size={22} />
                                        </div>

                                        <div>
                                            <h2>Certificate Details</h2>
                                            <p>
                                                Official certificate information
                                            </p>
                                        </div>
                                    </div>

                                    <div className="result-details-grid">

                                        <div className="result-detail-item">
                                            <div className="result-detail-icon">
                                                <Hash size={19} />
                                            </div>

                                            <div>
                                                <span>Certificate ID</span>
                                                <strong>
                                                    {certificateId || "Not specified"}
                                                </strong>
                                            </div>
                                        </div>

                                        <div className="result-detail-item">
                                            <div className="result-detail-icon">
                                                <User size={19} />
                                            </div>

                                            <div>
                                                <span>Certificate Holder</span>
                                                <strong>{holderName}</strong>
                                            </div>
                                        </div>

                                        {isUniversity && (
                                            <div className="result-detail-item">
                                                <div className="result-detail-icon">
                                                    <GraduationCap size={19} />
                                                </div>

                                                <div>
                                                    <span>University Name</span>
                                                    <strong>
                                                        {certificate.university_name ||
                                                            "Not specified"}
                                                    </strong>
                                                </div>
                                            </div>
                                        )}

                                        <div className="result-detail-item">
                                            <div className="result-detail-icon">
                                                {categoryField.icon}
                                            </div>

                                            <div>
                                                <span>{categoryField.label}</span>
                                                <strong>{categoryField.value}</strong>
                                            </div>
                                        </div>

                                        {isInternship && (
                                            <>
                                                <div className="result-detail-item">
                                                    <div className="result-detail-icon">
                                                        <Clock size={19} />
                                                    </div>

                                                    <div>
                                                        <span>Internship Duration</span>
                                                        <strong>
                                                            {certificate.internship_duration ||
                                                                certificate.duration ||
                                                                "Not specified"}
                                                        </strong>
                                                    </div>
                                                </div>

                                                <div className="result-detail-item">
                                                    <div className="result-detail-icon">
                                                        <CalendarDays size={19} />
                                                    </div>

                                                    <div>
                                                        <span>Starting Date</span>
                                                        <strong>
                                                            {formatDate(certificate.start_date)}
                                                        </strong>
                                                    </div>
                                                </div>

                                                <div className="result-detail-item">
                                                    <div className="result-detail-icon">
                                                        <CalendarDays size={19} />
                                                    </div>

                                                    <div>
                                                        <span>Ending Date</span>
                                                        <strong>
                                                            {formatDate(certificate.end_date)}
                                                        </strong>
                                                    </div>
                                                </div>
                                            </>
                                        )}

                                        <div className="result-detail-item">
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

                                        <div className="result-detail-item">
                                            <div className="result-detail-icon">
                                                {isRevoked ? (
                                                    <Ban size={19} />
                                                ) : (
                                                    <ShieldCheck size={19} />
                                                )}
                                            </div>

                                            <div>
                                                <span>Certificate Status</span>

                                                <strong
                                                    className={
                                                        isRevoked
                                                            ? "result-revoked"
                                                            : "result-active"
                                                    }
                                                >
                                                    {certificateStatus}
                                                </strong>
                                            </div>
                                        </div>

                                    </div>

                                    <div className="result-trust-note">
                                        <LockKeyhole size={17} />

                                        <span>
                                            This information is retrieved from
                                            The Net Rider's official records.
                                        </span>
                                    </div>

                                </div>
                            )}
                        </div>

                        {/* SHARE SECTION */}
                        {hasCertificate && (
                            <div className="result-share-section">

                                <div className="result-share-heading">
                                    <div className="result-share-icon">
                                        <Share2 size={20} />
                                    </div>

                                    <div>
                                        <h2>Share Certificate</h2>
                                        <p>
                                            Share your certificate verification
                                            with others.
                                        </p>
                                    </div>
                                </div>

                                <div className="result-share-buttons">

                                    <button
                                        type="button"
                                        className="result-share-button linkedin"
                                        onClick={handleLinkedInShare}
                                    >
                                        <Briefcase size={18} />
                                        LinkedIn
                                    </button>

                                    <button
                                        type="button"
                                        className="result-share-button facebook"
                                        onClick={handleFacebookShare}
                                    >
                                        <Users size={18} />
                                        Facebook
                                    </button>

                                    <button
                                        type="button"
                                        className="result-share-button instagram"
                                        onClick={handleNativeShare}
                                    >
                                        <Camera size={18} />
                                        Instagram / More
                                    </button>

                                    <button
                                        type="button"
                                        className="result-share-button copy"
                                        onClick={handleCopyLink}
                                    >
                                        <Copy size={18} />
                                        Copy Link
                                    </button>

                                </div>

                                {shareMessage && (
                                    <p className="result-share-message" role="status">
                                        <Check size={16} />
                                        {shareMessage}
                                    </p>
                                )}

                                <p className="result-share-note">
                                    Anyone opening this link can check the
                                    certificate's latest status through
                                    The Net Rider's verification system.
                                </p>

                            </div>
                        )}

                        {/* ACTIONS */}
                        <div className="result-actions">

                            {hasCertificate && (
                                <button
                                    type="button"
                                    className="result-print-button"
                                    onClick={handlePrint}
                                >
                                    <Printer size={17} />
                                    Print Details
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

                        {/* PRINT FOOTER */}
                        <div className="print-verification-note">
                            <img src="/logo.png" alt="The Net Rider" />

                            <span>
                                Verified through The Net Rider's Official
                                Certificate Verification System.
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
