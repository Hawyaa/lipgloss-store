import React, { useState, useEffect, useCallback } from 'react';
import './Filter.css';

const Filter = ({ products, onFilterChange }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 50]);
  const [inStockOnly, setInStockOnly] = useState(false);

  const categories = [
    { value: 'all', label: 'All Products' },
    { value: 'lip-gloss', label: 'Lip Gloss' },
    { value: 'lip-scrub', label: 'Lip Scrub' },
    { value: 'lip-balm', label: 'Lip Balm' },
    { value: 'lipstick', label: 'Lipstick' }
  ];

  // Use useCallback to prevent infinite re-renders
  const applyFilters = useCallback(() => {
    const filtered = products.filter(product => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      const matchesStock = !inStockOnly || product.stock > 0;
      
      return matchesCategory && matchesPrice && matchesStock;
    });
    
    onFilterChange(filtered);
  }, [selectedCategory, priceRange, inStockOnly, products, onFilterChange]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  return (
    <div className="filter">
      <h3 className="filter__title">Filters</h3>
      
      {/* Category Filter */}
      <div className="filter__section">
        <h4 className="filter__subtitle">Category</h4>
        <div className="filter__categories">
          {categories.map(category => (
            <label key={category.value} className="filter__category">
              <input
                type="radio"
                name="category"
                value={category.value}
                checked={selectedCategory === category.value}
                onChange={(e) => setSelectedCategory(e.target.value)}
              />
              <span>{category.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Filter */}
      <div className="filter__section">
        <h4 className="filter__subtitle">Price Range</h4>
        <div className="filter__price">
          <span>${priceRange[0]} - ${priceRange[1]}</span>
          <input
            type="range"
            min="0"
            max="50"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
            className="filter__price-slider"
          />
        </div>
      </div>

      {/* Stock Filter */}
      <div className="filter__section">
        <label className="filter__stock">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
          />
          <span>In Stock Only</span>
        </label>
      </div>

      {/* Clear Filters */}
      <button 
        className="filter__clear"
        onClick={() => {
          setSelectedCategory('all');
          setPriceRange([0, 50]);
          setInStockOnly(false);
        }}
      >
        Clear All Filters
      </button>
    </div>
  );
};

export default Filter;