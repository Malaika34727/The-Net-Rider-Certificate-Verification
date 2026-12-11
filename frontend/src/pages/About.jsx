
import { Link } from "react-router-dom";
import {
    ShieldCheck,
    Target,
    Eye,
    Award,
    LockKeyhole,
    CheckCircle2,
    ArrowRight
} from "lucide-react";
import "./About.css";
import Footer from "../components/Footer";
function About() {
    return (
        <div className="about-page">

            {/* Navbar */}
            <header className="about-header">
                <Link to="/" className="about-logo">
                    <img src="/logo.png" alt="Proofmark Logo" />
                    <span>PROOFMARK</span>
                </Link>

                <nav className="about-nav">
                    <Link to="/">Home</Link>
                    <Link to="/about" className="active">About Us</Link>
                    <Link to="/verify">Verify Certificate</Link>
                    <Link to="/contact">Contact</Link>
                </nav>
            </header>

            {/* Hero */}
            <section className="about-hero">
                <div className="about-hero-content">
                    <span className="about-eyebrow">
                        ABOUT PROOFMARK
                    </span>

                    <h1>
                        Building Trust Through
                        <span> Digital Verification.</span>
                    </h1>

                    <p>
                        We make certificate verification simple, secure
                        and accessible. Our goal is to help people
                        confidently verify the authenticity of certificates.
                    </p>

                    <Link to="/verify" className="about-primary-btn">
                        Verify a Certificate
                        <ArrowRight size={18} />
                    </Link>
                </div>

                <div className="about-hero-visual">
                    <div className="about-visual-card">
                        <div className="about-visual-icon">
                            <ShieldCheck size={54} />
                        </div>
                        <span className="about-visual-label">
                            TRUSTED VERIFICATION
                        </span>
                        <h2>Every Certificate.</h2>
                        <h2 className="gold-text">A Trusted Proof.</h2>
                        <div className="about-visual-line"></div>
                        <div className="about-verified">
                            <CheckCircle2 size={18} />
                            Authenticity Matters
                        </div>
                    </div>
                    <div className="about-decoration about-decoration-one"></div>
                    <div className="about-decoration about-decoration-two"></div>
                </div>
            </section>

            {/* Mission and Vision */}
            <section className="about-mission-section">
                <div className="about-section-heading">
                    <span className="about-eyebrow">OUR PURPOSE</span>
                    <h2>What Drives <span>Us</span></h2>
                    <p>
                        Creating a more reliable way to establish
                        trust in digital certificates.
                    </p>
                </div>

                <div className="about-purpose-grid">

                    <div className="about-purpose-card">
                        <div className="about-purpose-icon">
                            <Target size={30} />
                        </div>
                        <h3>Our Mission</h3>
                        <p>
                            To provide a simple and reliable platform
                            where certificates can be verified quickly
                            and their authenticity can be checked with confidence.
                        </p>
                    </div>

                    <div className="about-purpose-card">
                        <div className="about-purpose-icon">
                            <Eye size={30} />
                        </div>
                        <h3>Our Vision</h3>
                        <p>
                            To promote transparency and trust in
                            certificate verification through accessible
                            digital technology.
                        </p>
                    </div>

                </div>
            </section>

            {/* Features */}
            <section className="about-features-section">
                <div className="about-section-heading">
                    <span className="about-eyebrow">WHY PROOFMARK</span>
                    <h2>Verification Made <span>Reliable</span></h2>
                    <p>
                        A straightforward approach to certificate authenticity.
                    </p>
                </div>

                <div className="about-features-grid">

                    <div className="about-feature-card">
                        <ShieldCheck size={30} />
                        <h3>Reliable Verification</h3>
                        <p>
                            Check certificate information against
                            available official records.
                        </p>
                    </div>

                    <div className="about-feature-card">
                        <LockKeyhole size={30} />
                        <h3>Secure Access</h3>
                        <p>
                            Protected administrative access helps
                            manage certificate records securely.
                        </p>
                    </div>

                    <div className="about-feature-card">
                        <Award size={30} />
                        <h3>Easy to Use</h3>
                        <p>
                            A simple verification process designed
                            to make checking certificates convenient.
                        </p>
                    </div>

                </div>
            </section>

            {/* CTA */}
            <section className="about-cta">
                <div>
                    <span>YOUR TRUST MATTERS</span>
                    <h2>Have a Certificate to Verify?</h2>
                    <p>Check its authenticity with Proofmark.</p>
                </div>

                <Link to="/verify">
                    Verify Now
                    <ArrowRight size={18} />
                </Link>
            </section>

           <Footer />
             </div>
    );
}

export default About;
