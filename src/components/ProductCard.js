
const ProductCard = ({ product }) => {
  return (
    <div style={{
      border: '1px solid #ddd',
      padding: '10px',
      borderRadius: '10px',
      textAlign: 'center'
    }}>
      <img src={product.image} alt={product.name} style={{ width: '100px' }} />
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <button>Add to Cart</button>
    </div>
  );
};

export default ProductCard;
