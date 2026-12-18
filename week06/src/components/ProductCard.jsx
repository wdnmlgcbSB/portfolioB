function ProductCard({ title, category, stock, availabilityStatus }) {
  return (
    <div className={`product-card ${category}`}>
      <h3>{title}</h3>
      <span className="stock product-stock">Stock: {stock}</span>
    </div>
  );
}

export default ProductCard;
