import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import './Products.css';

const allProducts = [
  { id: 1, name: 'Smart Watch', price: 2999, image: 'https://via.placeholder.com/150' },
  { id: 2, name: 'Wireless Earbuds', price: 1599, image: 'https://via.placeholder.com/150' },
  { id: 3, name: 'Bluetooth Speaker', price: 899, image: 'https://via.placeholder.com/150' },
  { id: 4, name: 'Fitness Band', price: 1199, image: 'https://via.placeholder.com/150' },
  { id: 5, name: 'Mobile Charger', price: 499, image: 'https://via.placeholder.com/150' },
  // 🔁 Add more products here later
];

function Products() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = allProducts.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <div className="search-container">
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button>🔍</button>
      </div>

      <div className="products">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard product={product} key={product.id} />
          ))
        ) : (
          <p style={{ padding: '20px', fontWeight: 'bold' }}>No products found</p>
        )}
      </div>
    </div>
  );
}

export default Products;
