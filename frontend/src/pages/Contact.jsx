
import { useState } from "react";
import {
    Mail,
    Phone,
    MapPin,
    Send,
    MessageSquare,
    ShieldCheck,
    Clock,
    CheckCircle2,
    Sparkles,
    ArrowRight
} from "lucide-react";

import "./Contact.css";
import Navbar from "../components/Navbar";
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
        // Connect to backend API to save messages.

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

            <Navbar />

            {/* Hero Section */}
            <section className="contact-hero">

                <div className="contact-hero-content">

                    <span className="contact-hero-eyebrow">
                        <Sparkles size={15} />
                        WE ARE HERE TO HELP
                    </span>

                    <h1>
                        Let's Start a
                        <strong> Conversation.</strong>
                    </h1>

                    <p>
                        Have a question about certificate verification?
                        Need assistance? Get in touch with The Net Rider.
                        Our team is here to help you.
                    </p>

                    <a href="#contact-form" className="contact-hero-btn">
                        Contact Our Team
                        <ArrowRight size={18} />
                    </a>

                </div>

                <div className="contact-hero-decoration">
                    <div className="contact-hero-circle contact-circle-one"></div>
                    <div className="contact-hero-circle contact-circle-two"></div>

                    <div className="contact-hero-shield">
                        <ShieldCheck size={85} />
                        <span>YOUR TRUST MATTERS</span>
                    </div>
                </div>

            </section>

            {/* Contact Main */}
            <main className="contact-main">

                {/* Contact Information */}
                <section className="contact-info">

                    <span className="contact-eyebrow">
                        GET IN TOUCH
                    </span>

                    <h2>
                        We'd Love to
                        <span> Hear From You</span>
                    </h2>

                    <p className="contact-info-description">
                        Whether you have a question, need assistance
                        with certificate verification, or want to share
                        feedback, feel free to contact us.
                    </p>

                    <div className="contact-info-list">

                        {/* Email */}
                        <div className="contact-info-item">

                            <div className="contact-info-icon">
                                <Mail size={23} />
                            </div>

                            <div>
                                <h3>Email Support</h3>
                                <p>Send us your questions and inquiries.</p>

                                <a href="mailto:thenetrider295@gmail.com">
                                    thenetrider295@gmail.com
                                </a>
                            </div>

                        </div>

                        {/* Phone */}
                        <div className="contact-info-item">

                            <div className="contact-info-icon">
                                <Phone size={23} />
                            </div>

                            <div>
                                <h3>Phone Support</h3>
                                <p>Contact our team for assistance.</p>

                                <a href="tel:03339991018">
                                    03339991018
                                </a>
                            </div>

                        </div>

                        {/* Location */}
                        <div className="contact-info-item">

                            <div className="contact-info-icon">
                                <MapPin size={23} />
                            </div>

                            <div>
                                <h3>Our Service</h3>
                                <p>Digital certificate verification platform.</p>

                                <span>Online Service</span>
                            </div>

                        </div>

                    </div>

                    {/* Trust Note */}
                    <div className="contact-note">

                        <div className="contact-note-icon">
                            <ShieldCheck size={24} />
                        </div>

                        <div>
                            <h3>Your Trust Matters</h3>

                            <p>
                                The Net Rider is committed to providing
                                an accessible and reliable certificate
                                verification experience.
                            </p>
                        </div>

                    </div>

                </section>

                {/* Contact Form */}
                <section
                    className="contact-form-card"
                    id="contact-form"
                >

                    <div className="contact-form-heading">

                        <div className="contact-form-icon">
                            <MessageSquare size={25} />
                        </div>

                        <div>
                            <h2>Send Us a Message</h2>
                            <p>We'd be happy to hear from you.</p>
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
                            <label htmlFor="name">
                                Full Name
                            </label>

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
                            <label htmlFor="email">
                                Email Address
                            </label>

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
                            <label htmlFor="subject">
                                Subject
                            </label>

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
                            <label htmlFor="message">
                                Your Message
                            </label>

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

                        <button
                            type="submit"
                            className="contact-submit"
                        >
                            Send Message
                            <Send size={17} />
                        </button>

                    </form>

                    <div className="contact-form-security">
                        <Clock size={16} />

                        <span>
                            Thank you for contacting The Net Rider.
                        </span>
                    </div>

                </section>

            </main>

            <Footer />

        </div>
    );
}

export default Contact;
