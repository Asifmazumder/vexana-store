function Products() {
  return (
    <div>
      <h2>Our Products</h2>
      <p>We will show awesome items here!</p>
    </div>
    
  );
}
import './Products.css';

function Products() {
  const items = [
    {
      id: 1,
      name: 'Wireless Headphones',
      price: '₹1999',
      image: 'https://via.placeholder.com/200x150?text=Headphones',
    },
    {
      id: 2,
      name: 'Smart Watch',
      price: '₹2499',
      image: 'https://via.placeholder.com/200x150?text=Smart+Watch',
    },
    {
      id: 3,
      name: 'Gaming Mouse',
      price: '₹999',
      image: 'https://via.placeholder.com/200x150?text=Gaming+Mouse',
    },
  ];

  return (
    <div className="product-page">
      <h2>Our Products</h2>
      <div className="product-list">
        {items.map(item => (
          <div key={item.id} className="product-card">
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;

