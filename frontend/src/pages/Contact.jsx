
import { useState } from "react";
import { Link } from "react-router-dom";
import {
    Mail,
    Phone,
    MapPin,
    Send,
    MessageSquare,
    ShieldCheck,
    Clock,
    CheckCircle2
} from "lucide-react";
import "./Contact.css";
import Footer from "../components/Footer";

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setSubmitted(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Frontend demonstration only.
        // Connect this form to a backend API to save messages.
        setSubmitted(true);

        setFormData({
            name: "",
            email: "",
            subject: "",
            message: ""
        });
    };

    return (
        <div className="contact-page">

            {/* Navbar */}
            <header className="contact-header">
                <Link to="/" className="contact-logo">
                    <img src="/logo.png" alt="Proofmark Logo" />
                    <span>PROOFMARK</span>
                </Link>

                <nav className="contact-nav">
                    <Link to="/">Home</Link>
                    <Link to="/about">About Us</Link>
                    <Link to="/verify">Verify Certificate</Link>
                    <Link to="/contact" className="active">Contact</Link>
                </nav>
            </header>

            {/* Hero */}
            <section className="contact-hero">
                <span>WE ARE HERE TO HELP</span>
                <h1>Let's Start a <strong>Conversation.</strong></h1>
                <p>
                    Have a question about certificate verification?
                    Send us a message and let us know how we can help.
                </p>
            </section>

            {/* Contact Section */}
            <main className="contact-main">

                <section className="contact-info">

                    <span className="contact-eyebrow">
                        GET IN TOUCH
                    </span>

                    <h2>We'd Love to Hear From You</h2>

                    <p className="contact-info-description">
                        Whether you have a question, need assistance
                        or want to share feedback, you can reach us
                        through the contact form.
                    </p>

                    <div className="contact-info-list">

                        <div className="contact-info-item">
                            <div className="contact-info-icon">
                                <Mail size={22} />
                            </div>
                            <div>
                                <h3>Email Support</h3>
                                <p>Contact us for general inquiries.</p>
                                <a href="mailto:hello@proofmark.com">
                                    hello@proofmark.com
                                </a>
                            </div>
                        </div>

                        <div className="contact-info-item">
                            <div className="contact-info-icon">
                                <Phone size={22} />
                            </div>
                            <div>
                                <h3>Phone Support</h3>
                                <p>For assistance, contact our team.</p>
                                <span>Contact details coming soon</span>
                            </div>
                        </div>

                        <div className="contact-info-item">
                            <div className="contact-info-icon">
                                <MapPin size={22} />
                            </div>
                            <div>
                                <h3>Our Location</h3>
                                <p>Digital certificate verification platform.</p>
                                <span>Online Service</span>
                            </div>
                        </div>

                    </div>

                    <div className="contact-note">
                        <ShieldCheck size={22} />
                        <div>
                            <h3>Your Trust Matters</h3>
                            <p>
                                Proofmark is committed to making
                                certificate verification accessible
                                and reliable.
                            </p>
                        </div>
                    </div>

                </section>

                {/* Contact Form */}
                <section className="contact-form-card">

                    <div className="contact-form-heading">
                        <div className="contact-form-icon">
                            <MessageSquare size={25} />
                        </div>
                        <div>
                            <h2>Send Us a Message</h2>
                            <p>Fill out the form below.</p>
                        </div>
                    </div>

                    {submitted && (
                        <div className="contact-success">
                            <CheckCircle2 size={19} />
                            <span>
                                Demo form submitted successfully.
                                Messages are not saved to the database yet.
                            </span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="contact-field">
                            <label htmlFor="name">Full Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Enter your full name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="contact-field">
                            <label htmlFor="email">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="Enter your email address"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="contact-field">
                            <label htmlFor="subject">Subject</label>
                            <input
                                type="text"
                                id="subject"
                                name="subject"
                                placeholder="What is your message about?"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="contact-field">
                            <label htmlFor="message">Your Message</label>
                            <textarea
                                id="message"
                                name="message"
                                rows="5"
                                placeholder="Write your message here..."
                                value={formData.message}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button type="submit" className="contact-submit">
                            Send Message
                            <Send size={17} />
                        </button>

                    </form>

                    <div className="contact-form-security">
                        <Clock size={15} />
                        <span>Thank you for getting in touch with Proofmark.</span>
                    </div>

                </section>

            </main>

            <Footer />

        </div>
    );
}

export default Contact;
