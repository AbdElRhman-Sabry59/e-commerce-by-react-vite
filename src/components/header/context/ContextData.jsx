import React, { createContext, useEffect, useState } from 'react'

export const CartCntext = createContext()

export default function ContextData({ children }) {
    const [cartItems, setCartItems] = useState(() => {
        try {
            const savedData = localStorage.getItem("cartItems");
            return savedData ? JSON.parse(savedData) : [];
        } catch (error) {
            console.error("Failed to parse cartItems from localStorage:", error);
            return [];
        }
    })

    const addToCart = (item) => {
        if (!item) return;
        setCartItems((prevItems) => [...prevItems, item])
    }

    useEffect(() => {
        localStorage.setItem("cartItems", JSON.stringify(cartItems))
    }, [cartItems])

    const increaseQty = (id) => {
        setCartItems((prevItems) =>
            prevItems.map((item) =>
                item.id === id ? { ...item, qty: (item.qty || 1) + 1 } : item
            )
        );
    };

    const decreaseQty = (id) => {
        setCartItems((prevItems) =>
            prevItems.map((item) =>
                item.id === id ? { ...item, qty: Math.max((item.qty || 1) - 1, 1) } : item
            )
        );
    };

    const removeFromCart = (id) => {
        setCartItems((prevItems) =>
            prevItems.filter((item) => item.id !== id)
        );
    };

    const [favourt, setFavourt] = useState(() => {
        try {
            const savedFav = localStorage.getItem("favourtItem")
            return savedFav ? JSON.parse(savedFav) : []
        } catch (error) {
            console.error("Failed to parse favourites from localStorage:", error);
            return [];
        }
    })

    const addToFavourt = (item) => {
        setFavourt((prev) => {
            if (prev.some((i) => i.id === item.id)) return prev
            return [...prev, item]
        })
    }

    useEffect(() => {
        localStorage.setItem("favourtItem", JSON.stringify(favourt))
    }, [favourt])

    const removeFromFav = (id) => {
        setFavourt((prev) => prev.filter((i) => i.id !== id))
    }

    return (
        <CartCntext.Provider value={{
            cartItems, addToCart,
            increaseQty, decreaseQty,
            removeFromCart, addToFavourt, favourt, removeFromFav
        }}>
            {children}
        </CartCntext.Provider>
    )
}