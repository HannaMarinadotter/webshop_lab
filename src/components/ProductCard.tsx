import { Link } from "react-router-dom";
import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/product/${product.id}`}>
      <div className="product-card">
        <img src={product.image} alt={product.title} width="100" />

        <h3>{product.title}</h3>

        <p>{product.price} $</p>
      </div>
    </Link>
  );
}

export default ProductCard;
