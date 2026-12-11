
import { Link } from "react-router-dom";
import {
    ShieldCheck,
    Mail,
    Phone,
    ArrowUpRight,
    Award
} from "lucide-react";

import "./Footer.css";

function Footer() {
    return (
        <footer className="nr-footer">

            <div className="nr-footer-glow"></div>

            <div className="nr-footer-main">

                {/* Brand */}
                <div className="nr-footer-brand">

                    <Link to="/" className="nr-footer-logo">

                        <div className="nr-footer-logo-img">
                            <img
                                src="/logo.png"
                                alt="The Net Rider Logo"
                            />
                        </div>

                        <div>
                            <span className="nr-footer-brand-name">
                                THE NET RIDER
                            </span>

                            <small>LEARN • BUILD • GROW</small>
                        </div>

                    </Link>

                    <p>
                        A reliable platform for secure certificate
                        verification. Verify credentials with
                        confidence and trust.
                    </p>

                    <div className="nr-footer-tagline">
                        <ShieldCheck size={18} />
                        <span>Every Certificate. A Trusted Proof.</span>
                    </div>

                </div>

                {/* Quick Links */}
                <div className="nr-footer-links">

                    <h3>Quick Links</h3>

                    <Link to="/">Home</Link>
                    <Link to="/about">About Us</Link>
                    <Link to="/verify">Verify Certificate</Link>
                    <Link to="/contact">Contact Us</Link>

                </div>

                {/* Platform */}
                <div className="nr-footer-links">

                    <h3>Our Platform</h3>

                    <Link to="/verify">
                        <Award size={15} />
                        Certificate Verification
                    </Link>

                    <Link to="/about">Our Mission</Link>
                    <Link to="/about">Why The Net Rider</Link>

                </div>

                {/* Contact */}
                <div className="nr-footer-contact">

                    <h3>Get in Touch</h3>

                    <p>
                        Have a question about certificate verification?
                        Our team is here to help.
                    </p>

                    <a href="mailto:thenetrider295@gmail.com">
                        <Mail size={17} />
                        thenetrider295@gmail.com
                    </a>

                    <a href="tel:03339991018">
                        <Phone size={17} />
                        03339991018
                    </a>

                    <Link
                        to="/contact"
                        className="nr-footer-contact-btn"
                    >
                        Contact Our Team
                        <ArrowUpRight size={17} />
                    </Link>

                </div>

            </div>

            {/* Bottom Bar */}
            <div className="nr-footer-bottom">

                <p>
                    © {new Date().getFullYear()} The Net Rider.
                    All rights reserved.
                </p>

                <p className="nr-footer-bottom-tagline">
                    Secure Verification. Trusted Recognition.
                </p>

            </div>

        </footer>
    );
}

export default Footer;
