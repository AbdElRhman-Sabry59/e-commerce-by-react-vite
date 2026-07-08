import { Route, Routes } from "react-router-dom";
import BottomHeader from "./components/header/BottomHeader";
import TopHeader from "./components/header/TopHeader";
import Home from "./components/home/Home";

import "./index.css";
import ProductDetails from "./components/productDetails/ProductDetails";
import Cart from "./components/Cart/Cart";
import ScrollToTop from "./components/header/context/ScrollToTop";
import CategoryPage from "./components/categoryPage/CategoryPage";
import Favourt from "./components/Favourt/Favourt";
import AboutPage from "./components/aboutPage/AboutPage";
import AccessoriesPage from './components/accessoriesPage/AccessoriesPage';
import BlogPage from "./components/blog/BlogPage";
import ContactPage from "./components/contactPage/ContactPage";

function NotFound() {
  return (
    <div style={{ textAlign: "center", padding: "100px 20px" }}>
      <h2>404 - Page Not Found</h2>
      <p>This page doesn't exist yet.</p>
    </div>
  );
}

function App() {
  return (
    <>
      <ScrollToTop />
      <header>
        <TopHeader />
        <BottomHeader />
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/accessories' element={<AccessoriesPage />} />
        <Route path='/about' element={<AboutPage />} />
        <Route path='/blog' element={<BlogPage />} />
        <Route path='/contact' element={<ContactPage />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/category/:category" element={<CategoryPage />} />
        <Route path="/favourt" element={<Favourt />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;