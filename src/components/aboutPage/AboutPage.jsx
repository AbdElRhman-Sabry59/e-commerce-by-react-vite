import React from 'react'
import "./AboutPage.css"

export default function AboutPage() {
    return (
        <div className='about-page'>

            {/* Hero Section */}
            <div className="about-hero">
                <h1>Our Story</h1>
                <p>Crafting quality, one product at a time</p>
            </div>

            {/* Intro Section */}
            <div className="about-intro">
                <div className="about-intro-text">
                    <h2>Who We Are</h2>
                    <p>
                        Shopping From Me started with a simple idea: everyone deserves
                        access to quality products without the hassle. What began as a
                        small passion project has grown into a trusted destination for
                        customers who care about style, comfort, and value.
                    </p>
                    <p>
                        Every item in our store is carefully selected to make sure it
                        meets our standards for quality and design. We believe shopping
                        should be simple, enjoyable, and reliable — and that's exactly
                        what we aim to deliver every single day.
                    </p>
                </div>
                <div className="about-intro-image">
                    <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80" alt="Our story" />
                </div>
            </div>

            {/* Mission Section */}
            <div className="about-mission">
                <h2>Our Mission</h2>
                <p>
                    To bring our customers the best shopping experience possible by
                    combining quality products, fair prices, and outstanding service.
                    We're not just selling products — we're building trust, one order
                    at a time.
                </p>
            </div>

            {/* Values Section */}
            <div className="about-values">
                <h2>Why Choose Us</h2>
                <div className="about-values-grid">
                    <div className="value-card">
                        <div className="value-icon">🚚</div>
                        <h3>Fast Shipping</h3>
                        <p>Quick and reliable delivery to your doorstep, every time.</p>
                    </div>
                    <div className="value-card">
                        <div className="value-icon">✔️</div>
                        <h3>Quality Guaranteed</h3>
                        <p>Every product is checked to meet our high standards.</p>
                    </div>
                    <div className="value-card">
                        <div className="value-icon">💬</div>
                        <h3>24/7 Support</h3>
                        <p>Our team is always here to help, whenever you need us.</p>
                    </div>
                    <div className="value-card">
                        <div className="value-icon">💳</div>
                        <h3>Secure Payment</h3>
                        <p>Shop with confidence using our safe payment options.</p>
                    </div>
                </div>
            </div>

            {/* Call to Action */}
            <div className="about-cta">
                <h2>Ready to start shopping?</h2>
                <p>Explore our latest collection and find something you'll love.</p>
                <a href="/" className="about-cta-btn">Shop Now</a>
            </div>

        </div>
    )
}
