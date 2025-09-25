import React from 'react';
import ProductCard from './components/ProductCard/ProductCard';

interface Product {
  id: number;
  name: string;
  year: number;
  category: string;
  price: number;
  image: string;
}

const App: React.FC = () => {
  const products: Product[] = [
    {
      id: 1,
      name: 'Snickers Off-White',
      year: 2024,
      category: 'NIKE',
      price: 38.00,
      image: '/src/assets/shoe1.png', 
    },
    {
      id: 2,
      name: 'Snickers Off-White',
      year: 2024,
      category: 'NIKE',
      price: 38.00,
      image: '/src/assets/shoe2.png', 
    },
    {
      id: 3,
      name: 'Snickers Off-White',
      year: 2024,
      category: 'NIKE',
      price: 38.00,
      image: '/src/assets/shoe3.png', 
    },
  ];

  return (
    <div className="app-container">
      {products.map(product => (
        <ProductCard
          key={product.id}
          name={product.name}
          year={product.year}
          category={product.category}
          price={product.price}
          image={product.image}
        />
      ))}
    </div>
  );
};

export default App;