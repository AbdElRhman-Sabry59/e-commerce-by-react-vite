import React, { useContext, useEffect, useState } from 'react'
import "./AccessoriesPage.css"
import { CartCntext } from '../header/context/ContextData'
import Product from '../products/Product'

function AccessoriesPage() {
    const { cartItems } = useContext(CartCntext);
    const [accessories, setAccessories] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

    useEffect(() => {
        async function fetchAccessories() {
            try {
                setLoading(true);
                setError(false);

                const res = await fetch("https://dummyjson.com/products?limit=200");
                const data = await res.json();

                const accessories = data.products.filter(item =>
                    [
                        "mens-watches",
                        "womens-watches",
                        "sunglasses",
                        "womens-bags",
                        "womens-jewellery",
                        "mobile-accessories"
                    ].includes(item.category)
                );

                setAccessories(accessories);

            } catch (err) {
                console.error(err);
                setError(true);
            } finally {
                setLoading(false);
            }
        }

        fetchAccessories();
    }, []);
    return (
        <div className='accessories-page'>

            {/* Hero / Banner */}
            <div className="accessories-hero">
                <h1>Accessories</h1>
                <p>Complete your look with our finest accessories collection</p>
            </div>

            {/* Products Grid */}
            <div className="accessories-content">
                <div className="accessories-header">
                    <p>
                        Showing all <span>{accessories.length}</span> products
                    </p>
                </div>

                {error && (
                    <p className="accessories-empty">Something went wrong while loading accessories. Please try again later.</p>
                )}

                {!error && (
                    <div className="accessories-grid">
                        {accessories.map((item) => (
                            <Product
                                key={item.id}
                                title={item.title}
                                description={item.description}
                                images={item.images[0]}
                                price={item.price}
                                id={item.id}
                                rating={item.rating}
                            />
                        ))}
                    </div>
                )}

                {!loading && !error && accessories.length === 0 && (
                    <p className="accessories-empty">No accessories available right now. Check back soon!</p>
                )}
            </div>

        </div>
    )
}

export default AccessoriesPage