import React, { useEffect, useState } from "react";
import "./StyleHeader.css";
import { RxHamburgerMenu } from "react-icons/rx";
import { CiLogin, CiLogout } from "react-icons/ci";
import { Link, NavLink, useNavigate } from "react-router-dom";

function BottomHeader() {
    const navigate = useNavigate();
    const [selecteCategory, setSelecteCategory] = useState([]);
    const [selectedValue, setSelectedValue] = useState("all");

    useEffect(() => {
        fetch('https://dummyjson.com/products/categories')
            .then(res => res.json())
            .then(data => setSelecteCategory(data));
    }, []);

    const links = [
        { title: "Home", link: "/" },
        { title: "About", link: "/about" },
        { title: "Accessories", link: "/accessories" },
        { title: "Blog", link: "/blog" },
        { title: "Contact", link: "/contact" },
    ];

    const handleCategoryChange = (e) => {
        const value = e.target.value;
        setSelectedValue(value);
        if (value !== "all") {
            navigate(`/category/${value}`);
        } else {
            navigate(`/`);
        }
    };

    return (
        <nav className="bottom-header">

            <div className="container">
                <div className="category">
                    <RxHamburgerMenu className="menu-icon" />
                    <select value={selectedValue} onChange={handleCategoryChange}>
                        <option value="all">Browse Category (All)</option>
                        {selecteCategory.map((e) => (
                            <option key={e.slug} value={e.slug}>{e.name}</option>
                        ))}
                    </select>
                </div>

                <ul className="navLinks">
                    {links.map((e) => (
                        <li key={e.link}>
                            <NavLink to={e.link}>{e.title}</NavLink>
                        </li>
                    ))}
                </ul>

                <div className="register">
                    <Link to="/signup">
                        <CiLogout />
                        <span>Sign Up</span>
                    </Link>

                    <Link to="/login">
                        <CiLogin />
                        <span>Sign In</span>
                    </Link>
                </div>
            </div>
        </nav>
    );
}

export default BottomHeader;