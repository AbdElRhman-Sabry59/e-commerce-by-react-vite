import React, { useContext, useEffect, useState } from "react";
import "./StyleHeader.css";
import { FaSearch, FaHeart, FaShoppingCart } from "react-icons/fa";
import logo from "../../img/logo.svg";
import { Link } from "react-router-dom";
import { CartCntext } from "./context/ContextData";
import SearchItems from "../searchItems/SearchItems";

function TopHeader() {
    const { cartItems, favourt } = useContext(CartCntext);
    const [searchValue, setSearchValue] = useState("");
    const [searchResults, setSearchResults] = useState([]);

    useEffect(() => {
        if (!searchValue.trim()) {
            setSearchResults([]);
            return;
        }

        const timeoutId = setTimeout(() => {
            fetch(`https://dummyjson.com/products/search?q=${searchValue}`)
                .then((res) => res.json())
                .then((result) => setSearchResults(result.products || []))
                .catch((err) => console.error("Search failed:", err));
        }, 300);

        return () => clearTimeout(timeoutId);
    }, [searchValue]);

    return (
        <header className="top-header">
            <div className="container">
                <div className="searchForPro">
                    <input
                        onChange={(e) => setSearchValue(e.target.value)}
                        value={searchValue}
                        type="search"
                        placeholder="Search for products..."
                    />
                    <button>
                        <FaSearch />
                    </button>

                    <SearchItems
                        results={searchResults}
                        query={searchValue}
                        onItemClick={() => {
                            setSearchValue("");
                            setSearchResults([]);
                        }}
                    />
                </div>

                <Link to={"/"} className="logo">
                    <img src={logo} alt="Shopping from me" />
                </Link>

                <div className="icons">
                    <Link to={"/favourt"} className="icon-box">
                        <FaHeart />
                        <span>{favourt.length}</span>
                    </Link>

                    <Link to={"/cart"} className="icon-box">
                        <FaShoppingCart />
                        <span>{cartItems.length}</span>
                    </Link>
                </div>
            </div>
        </header>
    );
}

export default TopHeader;