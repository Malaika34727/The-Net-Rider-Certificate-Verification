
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
import Footer from "../components/Footer";

function Home() {
    return (
        <div className="home-page">

            {/* NAVBAR */}
            <header className="home-navbar">
                <div className="home-nav-container">

                    <Link to="/" className="home-brand">
                        <img src="/logo.png" alt="Proofmark Logo" />
                        <div className="brand-text">
                            <h2>Proofmark</h2>
                            <span>TRUSTED CERTIFICATE VERIFICATION</span>
                        </div>
                    </Link>

                    <nav className="home-nav-links">
                        <Link to="/" className="active-link">Home</Link>
                        <Link to="/about">About Us</Link>
                        <Link to="/contact">Contact</Link>
                    </nav>

                    <Link to="/verify" className="nav-verify-btn">
                        <Search size={17} />
                        Verify Certificate
                    </Link>

                </div>
            </header>


            {/* HERO SECTION */}
            <section className="home-hero">
                <div className="hero-background-circle circle-one"></div>
                <div className="hero-background-circle circle-two"></div>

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
                            with confidence. Proofmark makes certificate
                            verification simple, secure and reliable.
                        </p>

                        <div className="hero-buttons">
                            <Link to="/verify" className="hero-primary-btn">
                                <Search size={19} />
                                Verify Your Certificate
                                <ArrowRight size={18} />
                            </Link>

                            <Link to="/about" className="hero-secondary-btn">
                                Discover Proofmark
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

                        <div className="certificate-card">

                            <div className="certificate-top">
                                <div className="certificate-logo">
                                    <Award size={27} />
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
                                    <strong>Proofmark</strong>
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
                    <span className="section-eyebrow">ABOUT PROOFMARK</span>

                    <h2>
                        Confidence in Every
                        <span> Certificate</span>
                    </h2>

                    <p>
                        Proofmark provides a simple way to check the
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
                    <span className="section-eyebrow">SIMPLE PROCESS</span>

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
                        Proofmark's online verification system.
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
