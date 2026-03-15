import ProductCard from "./ProductCard";
import "../../styles/product.css";

const ProductGrid = ({ products }) => {
  if (!products || products.length === 0) {
    return <p className="no-products">No products available</p>;
  }

  return (
    <div className="product-grid container">
      {products.map((product) => (
        <ProductCard
          key={product.productId}
          product={product}
        />
      ))}
    </div>
  );
};

export default ProductGrid;