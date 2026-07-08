import React, { useContext } from 'react'
import "./Favourt.css"
import { useNavigate } from 'react-router-dom'
import { FaHeart, FaStar, FaRegStar, FaTrash } from "react-icons/fa";
import { CartCntext } from '../header/context/ContextData';

export default function Favourt() {
    const { favourt, removeFromFav, addToCart, cartItems } = useContext(CartCntext)
    const navigate = useNavigate();

    const renderStars = (rating) => {
        const totalStars = 5;
        const filledStars = Math.round(rating);
        return Array.from({ length: totalStars }, (_, i) =>
            i < filledStars
                ? <FaStar key={i} className="star-filled" />
                : <FaRegStar key={i} className="star-empty" />
        );
    };

    if (favourt.length === 0) {
        return (
            <div className="fav-page-container">
                <div className="empty-fav">
                    <FaHeart className="empty-fav-icon" />
                    <h2>Your favourites list is empty</h2>
                    <p>Add products you love to find them here later.</p>
                    <button onClick={() => navigate("/")}>Continue Shopping</button>
                </div>
            </div>
        )
    }

    return (
        <div className="fav-page-container">
            <h2 className="fav-title">My Favourites ({favourt.length})</h2>

            <div className="fav-grid">
                {favourt.map((item) => {
                    const isInCart = cartItems.some((c) => c.id === item.id);
                    return (
                        <div
                            key={item.id}
                            className="fav-card"
                            onClick={() => navigate(`/products/${item.id}`)}
                        >
                            <button
                                className="remove-fav-btn"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    removeFromFav(item.id);
                                }}
                            >
                                <FaTrash />
                            </button>

                            <div className="fav-img">
                                <img
                                    src={Array.isArray(item.images) ? item.images[0] : item.images}
                                    alt={item.title}
                                />
                            </div>

                            <h3>{item.title}</h3>

                            <div className="stars">
                                {renderStars(item.rating)}
                            </div>

                            <div className="price">${item.price}</div>

                            <button
                                className={isInCart ? "added disabled" : "added"}
                                disabled={isInCart}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if (!isInCart) addToCart(item);
                                }}
                            >
                                {isInCart ? "Already added" : "Add To Cart"}
                            </button>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}