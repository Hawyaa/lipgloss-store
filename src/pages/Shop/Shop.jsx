import React from "react";
import ProductCard from "../../components/ProductCard/ProductCard";
import "./Shop.css";

const products = [
  {
    id: 1,
    name: "Rose Glow Serum",
    price: 25.99,
    rating: 4.5,
    reviews: 120,
    stock: 10,
    image: "/images/serum.jpg",
    description: "Brightens your skin and gives a healthy glow.",
    usage: "Apply 2-3 drops on clean skin daily before moisturizer.",
  },
  {
    id: 2,
    name: "Velvet Matte Lipstick",
    price: 15.5,
    rating: 4.2,
    reviews: 88,
    stock: 8,
    image: "/images/lipstick.jpg",
    description: "Smooth matte finish with long-lasting color.",
    usage: "Apply evenly to lips. Reapply for bolder color.",
  },
  {
    id: 3,
    name: "Hydra Moisturizer",
    price: 19.99,
    rating: 4.7,
    reviews: 142,
    stock: 12,
    image: "/images/moisturizer.jpg",
    description: "Deeply hydrates your skin for 24 hours.",
    usage: "Massage onto clean face morning and night.",
  },
];

const Shop = () => {
  return (
    <div className="shop-page">
      <div className="shop-header">
        <h1 className="shop-title">Shop Our Collection</h1>
        <p className="shop-subtitle">
          Explore our premium beauty products designed for radiant skin.
        </p>
      </div>

      <div className="shop-content">
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;
