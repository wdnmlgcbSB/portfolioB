import ProductCard from './ProductCard.jsx';

function ProductList({ products, emptyMessage = 'No products found.' }) {
  if (products.length === 0) {
    return <p className="empty-message">{emptyMessage}</p>;
  }

  return (
    <div className="product-list">
      {products.map(product => (
        <ProductCard
          key={product.id}
          title={product.title}
          category={product.category}
          stock={product.stock}
          availabilityStatus={product.availabilityStatus}
        />
      ))}
    </div>
  );
}

export default ProductList;
