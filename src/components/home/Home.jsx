import React, { useEffect, useState } from 'react'
import "./Home.css"
import Hero from "../hero/Hero"
import SlideProduct from '../slideProduct/SlideProduct'

function Home() {
    const [category, setCategory] = useState([])
    const [allProducts, setAllProducts] = useState([])

    useEffect(() => {
        fetch('https://dummyjson.com/products/category-list')
            .then(res => res.json())
            .then(data => setCategory(data.slice(0, 5)))
            .catch(error => console.log(error));
    }, [])

    useEffect(() => {
        fetch("https://dummyjson.com/products?limit=0")
            .then(res => res.json())
            .then(data => setAllProducts(data.products))
            .catch(error => console.log(error));
    }, [])

    return (
        <>
            <div>
                <Hero />
                {category.map((cat) => {
                    const categoryProducts = allProducts.filter(p => p.category === cat)
                    return (
                        <SlideProduct
                            title={cat}
                            key={cat}
                            description={categoryProducts[0]?.description || ""}
                            products={categoryProducts}
                        />
                    )
                })}
            </div>
        </>
    )
}
export default Home