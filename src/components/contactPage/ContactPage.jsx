import React, { useRef, useState } from "react";
import "./ContactPage.css";
import emailjs from "@emailjs/browser";

import {
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope,
    FaClock,
} from "react-icons/fa";

function ContactPage() {

    const form = useRef();
    const [loading, setLoading] = useState(false);

    const sendEmail = (e) => {
        e.preventDefault();

        setLoading(true);

        emailjs.sendForm(
            "service_ykdp7mp",
            "template_d76fv8h",
            form.current,
            "j0MNK7i9-0XXrw5wj" // استبدلها بالمفتاح الحقيقي
        )
            .then(() => {
                alert("Message sent successfully!");
                form.current.reset();
                setLoading(false);
            })
            .catch((error) => {
                console.error(error);
                alert("Failed to send message.");
                setLoading(false);
            });
    };

    return (
        <div className="contact-page">

            {/* Hero */}
            <section className="contact-hero">
                <h1>Contact Us</h1>
                <p>
                    We're here to help. Reach out anytime and we'll gladly answer your questions.
                </p>
            </section>

            {/* Contact Info */}
            <section className="contact-info">

                <div className="info-card">
                    <FaMapMarkerAlt />
                    <h3>Our Address</h3>
                    <p>Cairo, Egypt</p>
                </div>

                <div className="info-card">
                    <FaPhoneAlt />
                    <h3>Phone</h3>
                    <p>+20 100 000 0000</p>
                </div>

                <div className="info-card">
                    <FaEnvelope />
                    <h3>Email</h3>
                    <p>support@shopping.com</p>
                </div>

                <div className="info-card">
                    <FaClock />
                    <h3>Working Hours</h3>
                    <p>Sat - Thu : 9AM - 10PM</p>
                </div>

            </section>

            {/* Contact Form */}
            <section className="contact-container">

                <div className="contact-form">

                    <h2>Send us a Message</h2>

                    <form ref={form} onSubmit={sendEmail}>

                        <div className="row">

                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name"
                                required
                            />

                            <input
                                type="email"
                                name="email"
                                placeholder="Your Email"
                                required
                            />

                        </div>

                        <input
                            type="text"
                            name="subject"
                            placeholder="Subject"
                            required
                        />

                        <textarea
                            name="message"
                            rows="7"
                            placeholder="Write your message..."
                            required
                        ></textarea>

                        <button
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? "Sending..." : "Send Message"}
                        </button>

                    </form>

                </div>

            </section>

            {/* FAQ */}

            <section className="faq">

                <h2>Frequently Asked Questions</h2>

                <div className="faq-item">
                    <h4>How long does shipping take?</h4>
                    <p>Usually between 2 - 5 business days.</p>
                </div>

                <div className="faq-item">
                    <h4>Can I return a product?</h4>
                    <p>Yes, within 14 days if the product is unused.</p>
                </div>

                <div className="faq-item">
                    <h4>How can I track my order?</h4>
                    <p>You can track your order from your account dashboard.</p>
                </div>

            </section>

        </div>
    );
}

export default ContactPage;