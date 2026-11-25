

import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import {
  toggleWish,
  selectWishIds
} from "../store/wishlistSlice";

import { addToCart } from "../store/cartSlice";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  const wishIds = useSelector(selectWishIds);

  const isWished = wishIds.includes(product.id);

  return (
    <div className="product-card">

      <img
        src={product.image}
        alt={product.title}
        className="product-image"
      />

      <h3>{product.title}</h3>

      <p>Category: {product.category}</p>

      <h3>Rs. {product.price}</h3>

      <Link to={`/product/${product.id}`}>
        View Product
      </Link>

      <button
        onClick={() => dispatch(addToCart(product))}
      >
        Add to Cart
      </button>

      <button
        onClick={() => dispatch(toggleWish(product.id))}
      >
        {isWished ? "Wished " : "Add to Wishlist "}
      </button>

    </div>
  );
}

export default ProductCard;
