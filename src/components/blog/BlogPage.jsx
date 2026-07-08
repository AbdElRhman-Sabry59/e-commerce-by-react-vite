import React from "react";
import "./BlogPage.css";

function BlogPage() {
    const blogs = [
        {
            id: 1,
            title: "Top Fashion Trends This Season",
            image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b",
            desc: "Discover the latest fashion trends and accessories everyone is talking about."
        },
        {
            id: 2,
            title: "How To Choose The Perfect Watch",
            image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49",
            desc: "A complete guide to selecting a watch that matches your style."
        },
        {
            id: 3,
            title: "Best Accessories For Everyday Look",
            image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf",
            desc: "Simple accessories can completely transform your appearance."
        }
    ];

    return (
        <div className="blog-page">

            <section className="blog-hero">
                <h1>Our Blog</h1>
                <p>
                    Fashion inspiration, shopping guides and style tips
                    from our experts.
                </p>
            </section>

            <section className="featured-blog">
                <div className="featured-content">
                    <span>Featured Article</span>

                    <h2>
                        How Accessories Define Your Personality
                    </h2>

                    <p>
                        Accessories are more than simple additions.
                        They express confidence, elegance and
                        individuality.
                    </p>

                    <button>Read More</button>
                </div>

                <img
                    src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f"
                    alt=""
                />
            </section>

            <section className="latest-posts">
                <h2>Latest Articles</h2>

                <div className="blog-grid">
                    {blogs.map((blog) => (
                        <div className="blog-card" key={blog.id}>
                            <img src={blog.image} alt="" />

                            <div className="blog-info">
                                <h3>{blog.title}</h3>
                                <p>{blog.desc}</p>

                                <button>
                                    Read Article
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="newsletter">
                <h2>Subscribe To Our Newsletter</h2>

                <p>
                    Get weekly fashion tips and exclusive offers.
                </p>

                <div className="newsletter-box">
                    <input
                        type="email"
                        placeholder="Enter your email"
                    />

                    <button>Subscribe</button>
                </div>
            </section>

        </div>
    );
}

export default BlogPage;