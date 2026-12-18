function ProductCard({ title, category, stock, availabilityStatus }) {
  return (
    <div className={`product-card ${category}`}>
      <h3>{title}</h3>
      <span className="stock product-stock">Stock: {stock}</span>
      {category === 'beauty'
        ? <span className="badge beauty">Beauty</span>
        : <span className="badge fragrances">Fragrances</span>}
      {availabilityStatus === 'Low Stock' && (
        <span className="badge lowstock">Low Stock</span>
      )}
    </div>
  );
}

export default ProductCard;
