
import { Link } from "react-router-dom";
import { ShieldCheck, Mail, ArrowUpRight } from "lucide-react";
import "./Footer.css";

function Footer() {
    return (
        <footer className="pm-footer">

            <div className="pm-footer-main">

                {/* Brand */}
                <div className="pm-footer-brand">
                    <Link to="/" className="pm-footer-logo">
                        <img src="/logo.png" alt="Proofmark Logo" />
                        <span>PROOFMARK</span>
                    </Link>

                    <p>
                        Making certificate verification simple,
                        secure and trustworthy.
                    </p>

                    <div className="pm-footer-tagline">
                        <ShieldCheck size={17} />
                        Every Certificate. A Trusted Proof.
                    </div>
                </div>

                {/* Quick Links */}
                <div className="pm-footer-links">
                    <h3>Quick Links</h3>
                    <Link to="/">Home</Link>
                    <Link to="/about">About Us</Link>
                    <Link to="/verify">Verify Certificate</Link>
                    <Link to="/contact">Contact Us</Link>
                </div>

                {/* Services */}
                <div className="pm-footer-links">
                    <h3>Our Platform</h3>
                    <Link to="/verify">Certificate Verification</Link>
                    <Link to="/about">Our Mission</Link>
                    <Link to="/about">Why Proofmark</Link>
                </div>

                {/* Contact */}
                <div className="pm-footer-contact">
                    <h3>Get in Touch</h3>

                    <a href="mailto:hello@proofmark.com">
                        <Mail size={17} />
                        hello@proofmark.com
                    </a>

                    <Link to="/contact" className="pm-footer-contact-link">
                        Contact Our Team
                        <ArrowUpRight size={16} />
                    </Link>
                </div>

            </div>

            <div className="pm-footer-bottom">
                <p>
                    © {new Date().getFullYear()} Proofmark. All rights reserved.
                </p>

                <p className="pm-footer-bottom-tagline">
                    Every Certificate. A Trusted Proof.
                </p>
            </div>

        </footer>
    );
}

export default Footer;
