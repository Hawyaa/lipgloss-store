import React from "react";
import { useLocation, Link } from "react-router-dom";
import "./ProductDetail.css";

const ProductDetail = () => {
  const { state } = useLocation();
  const product = state?.product;

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <p>We couldn't find the product you're looking for.</p>
        <Link to="/shop">
          <button className="back-to-shop-btn">Back to Shop</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="product-detail">
      <div className="product-detail-container">
        <img src={product.image} alt={product.name} className="product-detail-img" />

        <div className="product-detail-info">
          <h1>{product.name}</h1>
          <p className="product-detail-price">${product.price}</p>
          <p className="product-detail-desc">{product.description}</p>

          <div className="product-detail-usage">
            <h3>How to Use:</h3>
            <p>{product.usage}</p>
          </div>

          <Link to="/shop" className="back-link">← Back to Shop</Link>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
