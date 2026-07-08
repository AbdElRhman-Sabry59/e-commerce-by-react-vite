import React from "react";
import { useNavigate } from "react-router-dom";
import "./SearchItems.css";

function SearchItems({ results, query, onItemClick }) {
  const navigate = useNavigate();

  if (!query) return null;

  const handleClick = (id) => {
    navigate(`/products/${id}`);
    if (onItemClick) onItemClick();
  };

  return (
    <div className="search-dropdown">
      {results.length > 0 ? (
        results.map((item) => (
          <div
            key={item.id}
            className="search-item"
            onClick={() => handleClick(item.id)}
          >
            <img src={item.thumbnail} alt={item.title} />
            <span>{item.title}</span>
          </div>
        ))
      ) : (
        <div className="no-results">No products found</div>
      )}
    </div>
  );
}

export default SearchItems;