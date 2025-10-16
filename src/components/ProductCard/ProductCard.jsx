import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Star, ShoppingBag } from "lucide-react";
import { CartContext } from "../../context/CartContext";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    alert(`${product.name} added to cart!`);
  };

  const handleProductClick = () => {
    navigate(`/product/${product.id}`, { state: { product } });
  };

  return (
    <div className="product-card" onClick={handleProductClick}>
      <img src={product.image} alt={product.name} className="product-image" />

      <div className="product-info">
        <h3 className="product-title">{product.name}</h3>

        <div className="rating-container">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={16}
              fill={i < Math.floor(product.rating) ? "#ffd700" : "none"}
              color="#ffd700"
            />
          ))}
          <span>({product.reviews})</span>
        </div>

        <p className="product-price">${product.price.toFixed(2)}</p>

        <button className="add-to-cart-btn" onClick={handleAddToCart}>
          <ShoppingBag size={16} /> Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
