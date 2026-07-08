import React, { useContext, useEffect, useState } from 'react'
import "./ProductDetails.css"
import { useParams } from 'react-router-dom'
import { FaStar, FaRegStar, FaCartPlus, FaShare, FaHeart } from "react-icons/fa";
import SlideProduct from '../slideProduct/SlideProduct';
import "./Loading.css"
import { CartCntext } from '../header/context/ContextData';

export default function ProductDetails() {
    const { cartItems, addToCart } = useContext(CartCntext)
    const { id } = useParams()
    const [info, setInfo] = useState(null)
    const [relatedProduct, setRealtedProduct] = useState([])
    const [mainImage, setMainImage] = useState(null)
    const [error, setError] = useState(false)

    useEffect(() => {
        setInfo(null);
        setError(false);
        let ignore = false;

        fetch(`https://dummyjson.com/products/${id}`)
            .then(res => {
                if (!res.ok) throw new Error("Product not found");
                return res.json();
            })
            .then(data => {
                if (!ignore) {
                    setInfo(data);
                    setMainImage(data.images?.[0] || null);
                }
            })
            .catch(err => {
                console.error("Failed to fetch product:", err);
                if (!ignore) setError(true);
            });

        return () => { ignore = true; };
    }, [id]);

    useEffect(() => {
        if (!info) return;
        let ignore = false;

        fetch(`https://dummyjson.com/products/category/${info.category}`)
            .then(res => res.json())
            .then(data => {
                if (!ignore) setRealtedProduct(data.products || []);
            })
            .catch(err => console.error("Failed to fetch related products:", err));

        return () => { ignore = true; };
    }, [info])

    if (error) {
        return (
            <div className="container">
                <p style={{ textAlign: "center", padding: "80px 0", color: "#999" }}>
                    Sorry, this product could not be found.
                </p>
            </div>
        )
    }

    if (!info) {
        return (
            <div className="container">
                <div className="datails skeleton-wrapper">
                    <div className="details-img">
                        <div className="skeleton skeleton-main-img"></div>
                        <div className="properity-img">
                            <div className="skeleton skeleton-thumb"></div>
                            <div className="skeleton skeleton-thumb"></div>
                            <div className="skeleton skeleton-thumb"></div>
                        </div>
                    </div>

                    <div className="details-content">
                        <div className="skeleton skeleton-title"></div>
                        <div className="skeleton skeleton-stars"></div>
                        <div className="skeleton skeleton-price"></div>
                        <div className="skeleton skeleton-line"></div>
                        <div className="skeleton skeleton-line short"></div>
                        <div className="skeleton skeleton-desc"></div>
                        <div className="skeleton skeleton-btn"></div>
                    </div>
                </div>
            </div>
        )
    }

    const isInCart = cartItems.some((item) => item.id === info.id);

    const renderStars = (rating) => {
        const totalStars = 5;
        const filledStars = Math.round(rating);

        return Array.from({ length: totalStars }, (_, i) =>
            i < filledStars
                ? <FaStar key={i} className="star-filled" />
                : <FaRegStar key={i} className="star-empty" />
        );
    };

    return (
        <div>
            <div className="container">
                <div className="datails">
                    <div className="details-img">
                        <img id='big_img' src={mainImage} alt={info.title} />
                        <div className="properity-img">
                            {info.images.map((img, i) =>
                                <img
                                    key={i}
                                    src={img}
                                    alt={info.title}
                                    onClick={() => setMainImage(img)}
                                />
                            )}
                        </div>
                    </div>

                    <div className="details-content">
                        <h2>{info.title}</h2>

                        <div className="stars">
                            {renderStars(info.rating)}
                        </div>

                        <div className="price">${info.price}</div>

                        <p>Availability: {info.availabilityStatus || (info.stock > 0 ? "In Stock" : "Out of Stock")}</p>

                        <p>Brand: {info.brand}</p>

                        <div className="desc">
                            {info.description}
                        </div>

                        <p>Hurry Up! Only {info.stock} products left in stock.</p>

                        <div className="btn">
                            <button
                                className={isInCart ? "added disabled" : "added"}
                                disabled={isInCart}
                                onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    if (!isInCart) {
                                        addToCart(info);
                                    }
                                }}
                            >
                                {isInCart ? "Already added" : "Add To Cart"}
                            </button>
                            <FaCartPlus />
                        </div>

                        <div className="details-icons">
                            <FaHeart />
                            <FaShare />
                        </div>
                    </div>
                </div>

                {relatedProduct.length > 0 && (
                    <SlideProduct
                        title={info.category}
                        description={relatedProduct[0]?.description || ""}
                        products={relatedProduct.filter(p => p.id !== info.id)}
                    />
                )}
            </div>
        </div>
    )
};