import React, { useContext } from 'react'
import { MdDelete } from "react-icons/md";
import { FaShoppingCart } from "react-icons/fa";
import { Link } from 'react-router-dom';

import "./Cart.css"
import { CartCntext } from '../header/context/ContextData'

export default function Cart() {
    const { cartItems, removeFromCart, increaseQty, decreaseQty } = useContext(CartCntext)

    const total = cartItems.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);

    return (
        <div className="cartPage">
            {cartItems.length < 1 ? (
                <div className="emptyCart">
                    <FaShoppingCart className="emptyCartIcon" />
                    <h2>Your cart is empty</h2>
                    <p>Looks like you haven't added anything to your cart yet.</p>
                    <Link to="/" className="continueShoppingBtn">
                        Continue Shopping
                    </Link>
                </div>
            ) : (
                <div className="productInCart">
                    <h2>Order Summary</h2>

                    {cartItems.map((item) => (
                        <div className="info" key={item.id}>
                            <div className="imgInCart">
                                <img src={item.images} alt={item.title} />
                            </div>
                            <div className="contentInCart">
                                <p className="itemTitle">{item.title}</p>
                                <p className="itemPrice">${item.price}</p>
                                <div className="calc">
                                    <button onClick={() => decreaseQty(item.id)}>-</button>
                                    <span>{item.qty || 1}</span>
                                    <button onClick={() => increaseQty(item.id)}>+</button>
                                </div>
                                <MdDelete
                                    className="deleteIcon"
                                    onClick={() => removeFromCart(item.id)}
                                />
                            </div>
                        </div>
                    ))}

                    <div className="cartFooter">
                        <span className="total">Total: ${total.toFixed(2)}</span>
                        <button className="placeOrderBtn">Place Order</button>
                    </div>
                </div>
            )}
        </div>
    )
}