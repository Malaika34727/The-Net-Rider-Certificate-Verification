
import { Link } from "react-router-dom";
import {
    ShieldCheck,
    Search,
    Award,
    CheckCircle2,
    ArrowRight,
    LockKeyhole,
    FileCheck2,
    Globe2,
    BadgeCheck,
    ChevronRight
} from "lucide-react";

import "./Home.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
    return (
        <div className="home-page">

            <Navbar />

            {/* HERO SECTION */}
            <section className="home-hero">
                <div className="hero-background-circle circle-one"></div>
                <div className="hero-background-circle circle-two"></div>
                <div className="hero-background-grid"></div>

                <div className="hero-container">

                    <div className="hero-content">

                        <div className="hero-badge">
                            <ShieldCheck size={16} />
                            <span>TRUST. TRANSPARENCY. AUTHENTICITY.</span>
                        </div>

                        <h1>
                            Every Certificate.
                            <span> A Trusted Proof.</span>
                        </h1>

                        <p className="hero-description">
                            Verify academic and professional certificates
                            with confidence. The Net Rider makes certificate
                            verification simple, secure and reliable.
                        </p>

                        <div className="hero-buttons">
                            <Link to="/verify" className="hero-primary-btn">
                                <Search size={19} />
                                Verify Your Certificate
                                <ArrowRight size={18} />
                            </Link>

                            <Link to="/about" className="hero-secondary-btn">
                                Discover The Net Rider
                            </Link>
                        </div>

                        <div className="hero-trust">
                            <div className="trust-icon">
                                <LockKeyhole size={17} />
                            </div>
                            <span>Secure and reliable verification system</span>
                        </div>

                    </div>

                    {/* HERO VISUAL */}
                    <div className="hero-visual">

                        <div className="visual-glow"></div>
                        <div className="visual-ring"></div>

                        <div className="certificate-card">

                            <div className="certificate-top">
                                <div className="certificate-logo">
                                    <img src="/logo.png" alt="The Net Rider Logo" />
                                </div>

                                <span className="certificate-label">
                                    VERIFIED DOCUMENT
                                </span>
                            </div>

                            <div className="certificate-divider"></div>

                            <div className="certificate-content">
                                <span className="certificate-small">
                                    CERTIFICATE OF ACHIEVEMENT
                                </span>

                                <h3>Certificate</h3>

                                <p className="certificate-presented">
                                    This certificate is awarded to
                                </p>

                                <h4>Verified Student</h4>

                                <div className="certificate-line"></div>

                                <p className="certificate-course">
                                    Professional Course Completion
                                </p>
                            </div>

                            <div className="certificate-bottom">
                                <div>
                                    <span>ISSUED BY</span>
                                    <strong>The Net Rider</strong>
                                </div>

                                <div className="certificate-seal">
                                    <ShieldCheck size={29} />
                                    <span>AUTHENTIC</span>
                                </div>
                            </div>

                            <div className="certificate-verified">
                                <CheckCircle2 size={17} />
                                Digitally Verifiable
                            </div>

                        </div>

                        <div className="floating-verified">
                            <div className="floating-check">
                                <CheckCircle2 size={22} />
                            </div>
                            <div>
                                <strong>Verified</strong>
                                <span>Certificate Authentic</span>
                            </div>
                        </div>

                        <div className="floating-security">
                            <ShieldCheck size={23} />
                            <span>Secure Verification</span>
                        </div>

                    </div>

                </div>
            </section>

            {/* TRUST STRIP */}
            <section className="trust-strip">
                <div className="trust-strip-container">

                    <div className="trust-item">
                        <ShieldCheck size={23} />
                        <span>Trusted Verification</span>
                    </div>

                    <div className="trust-item">
                        <LockKeyhole size={23} />
                        <span>Secure Access</span>
                    </div>

                    <div className="trust-item">
                        <FileCheck2 size={23} />
                        <span>Reliable Records</span>
                    </div>

                    <div className="trust-item">
                        <Globe2 size={23} />
                        <span>Easy Online Access</span>
                    </div>

                </div>
            </section>

            {/* ABOUT SECTION */}
            <section className="home-about section-padding">

                <div className="section-heading">
                    <span className="section-eyebrow">
                        ABOUT THE NET RIDER
                    </span>

                    <h2>
                        Confidence in Every
                        <span> Certificate</span>
                    </h2>

                    <p>
                        The Net Rider provides a simple way to check the
                        authenticity of certificates through a secure
                        online verification process.
                    </p>
                </div>

                <div className="about-feature-grid">

                    <div className="about-feature-card">
                        <div className="feature-icon">
                            <ShieldCheck size={27} />
                        </div>
                        <h3>Authenticity</h3>
                        <p>
                            Check whether a certificate is genuine and
                            officially recorded in the system.
                        </p>
                    </div>

                    <div className="about-feature-card">
                        <div className="feature-icon">
                            <LockKeyhole size={27} />
                        </div>
                        <h3>Security</h3>
                        <p>
                            Access certificate information through a
                            secure and controlled verification process.
                        </p>
                    </div>

                    <div className="about-feature-card">
                        <div className="feature-icon">
                            <Globe2 size={27} />
                        </div>
                        <h3>Accessibility</h3>
                        <p>
                            Verify certificate details online without
                            complicated procedures.
                        </p>
                    </div>

                </div>

                <div className="about-more">
                    <Link to="/about">
                        Learn More About Us
                        <ChevronRight size={18} />
                    </Link>
                </div>

            </section>

            {/* HOW IT WORKS */}
            <section className="how-it-works section-padding">

                <div className="section-heading">
                    <span className="section-eyebrow">
                        SIMPLE PROCESS
                    </span>

                    <h2>
                        How Certificate
                        <span> Verification Works</span>
                    </h2>

                    <p>
                        Verify your certificate in just three simple steps.
                    </p>
                </div>

                <div className="steps-grid">

                    <div className="step-card">
                        <div className="step-number">01</div>
                        <div className="step-icon">
                            <Search size={28} />
                        </div>
                        <h3>Enter Certificate ID</h3>
                        <p>
                            Enter the unique certificate ID provided
                            on your certificate.
                        </p>
                    </div>

                    <div className="step-connector">
                        <ArrowRight size={23} />
                    </div>

                    <div className="step-card">
                        <div className="step-number">02</div>
                        <div className="step-icon">
                            <FileCheck2 size={28} />
                        </div>
                        <h3>Verify Information</h3>
                        <p>
                            Our system checks the certificate record
                            against the stored information.
                        </p>
                    </div>

                    <div className="step-connector">
                        <ArrowRight size={23} />
                    </div>

                    <div className="step-card">
                        <div className="step-number">03</div>
                        <div className="step-icon">
                            <BadgeCheck size={28} />
                        </div>
                        <h3>View Verification Result</h3>
                        <p>
                            Get the certificate status and available
                            certificate details.
                        </p>
                    </div>

                </div>

            </section>

            {/* CTA SECTION */}
            <section className="home-cta-section">

                <div className="cta-decoration cta-circle-one"></div>
                <div className="cta-decoration cta-circle-two"></div>

                <div className="cta-content">
                    <div className="cta-icon">
                        <ShieldCheck size={31} />
                    </div>

                    <span>YOUR TRUST MATTERS</span>

                    <h2>
                        Have a Certificate?
                        <br />
                        Verify It with Confidence.
                    </h2>

                    <p>
                        Check your certificate authenticity through
                        The Net Rider's online verification system.
                    </p>

                    <Link to="/verify" className="cta-button">
                        Verify Certificate Now
                        <ArrowRight size={19} />
                    </Link>
                </div>

            </section>

            <Footer />

        </div>
    );
}

export default Home;
