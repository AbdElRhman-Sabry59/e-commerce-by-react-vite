import React, { useContext } from 'react'
import "./Product.css"
import { useNavigate } from 'react-router-dom'
import { FaStar, FaRegStar } from "react-icons/fa";
import { CartCntext } from '../header/context/ContextData';
import { FaHeart } from "react-icons/fa";

export default function Product(props) {
    const { cartItems, addToCart, addToFavourt, favourt, removeFromFav } = useContext(CartCntext)
    const navigate = useNavigate();

    const isInCart = cartItems.some((item) => item.id === props.id);

    const renderStars = (rating) => {
        const totalStars = 5;
        const filledStars = Math.round(rating);

        return Array.from({ length: totalStars }, (_, i) =>
            i < filledStars
                ? <FaStar key={i} className="star-filled" />
                : <FaRegStar key={i} className="star-empty" />
        );
    };

    const handleCardClick = () => {
        navigate(`/products/${props.id}`);
    };

    const handleAddToCart = (e) => {
        e.stopPropagation();
        if (!isInCart) {
            addToCart(props);
        }
    };

    const isInFav = favourt.some(i => i.id === props.id)

    const handleAddToFiv = (e) => {
        e.stopPropagation();
        if (isInFav) {
            removeFromFav(props.id)
        } else {
            addToFavourt(props)
        }
    }

    return (
        <div className="product" onClick={handleCardClick} style={{ cursor: "pointer" }}>
            <div className="container">
                <div className="img">
                    <img src={props.images} alt={props.title} />
                </div>
                <h2>{props.title}</h2>
                <div className="stars">
                    {renderStars(props.rating)}
                </div>
                <div className="price">${props.price}</div>
                <div className="btn">
                    <button
                        className={isInCart ? "added disabled" : "added"}
                        disabled={isInCart}
                        onClick={handleAddToCart}
                    >
                        {isInCart ? "Already added" : "Add To Cart"}
                    </button>
                    <span
                        onClick={handleAddToFiv}
                        className={isInFav ? "fav-icon active" : "fav-icon"}
                    >
                        <FaHeart />
                    </span>
                </div>
            </div>
        </div>
    )
}