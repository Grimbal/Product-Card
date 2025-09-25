import React from 'react';
import './ProductCard.css';

export interface ProductCardProps {
  name: string;
  year: number;
  category: string;
  price: number;
  image: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ name, year, category, price, image }) => {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={image} alt={name} className="product-image" />
      </div>
      <div className="product-info">
        <h3 className="product-name">{name}</h3>
        <h3 className="product-year">{year}</h3>
        <p className="product-category">{category}</p>
        <p className="product-price">${price.toFixed(2)}</p>
      </div>
      <button className="add-button">
        <span className="add-icon">+</span>
      </button>
    </div>
  );
};

export default ProductCard;