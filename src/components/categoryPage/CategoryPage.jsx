import React, { useEffect, useState } from 'react'
import "./CategoryPage.css"
import { useParams } from 'react-router-dom'
import Product from '../products/Product'

function CategoryPage() {
    const { category } = useParams()
    const [categoryPro, setCategoryPro] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

    useEffect(() => {
        setLoading(true)
        setError(false)

        fetch(`https://dummyjson.com/products/category/${category}`)
            .then(res => res.json())
            .then(data => {
                setCategoryPro(data.products || [])
                setLoading(false)
            })
            .catch(err => {
                console.error("Failed to fetch category products:", err)
                setError(true)
                setLoading(false)
            });
    }, [category])

    return (
        <div className="category-page">
            <div className="slidProduct-content">
                <h2>{`${category}: ${categoryPro.length} Items`}</h2>
            </div>

            {error ? (
                <p style={{ textAlign: "center", color: "#999", padding: "60px 0" }}>
                    Something went wrong while loading this category. Please try again later.
                </p>
            ) : (
                <div className="category-page-grid">
                    {!loading && categoryPro.map((product) => (
                        <Product
                            key={product.id}
                            title={product.title}
                            description={product.description}
                            images={product.images[0]}
                            price={product.price}
                            id={product.id}
                            rating={product.rating}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}

export default CategoryPage