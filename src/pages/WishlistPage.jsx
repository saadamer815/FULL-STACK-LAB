
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";

import products from "../data/products";

import {
  selectWishIds,
  clearWish,
  toggleWish
} from "../store/wishlistSlice";

function WishlistPage() {
  const wishIds = useSelector(selectWishIds);
  const dispatch = useDispatch();

  const wishedProducts = products.filter(
    (product) => wishIds.includes(product.id)
  );

  return (
    <div className="wishlist-page">

      <section className="wishlist-hero">
        <h1>My Wishlist </h1>
        <p>Your favorite products, all in one place.</p>
        <span>{wishedProducts.length} Saved Products</span>
      </section>

      <div className="wishlist-container">

        <div className="wishlist-heading">
          <div>
            <h2>Saved Items</h2>
            <p>Products you have added to your wishlist.</p>
          </div>

          {wishedProducts.length > 0 && (
            <button
              className="clear-btn"
              onClick={() => dispatch(clearWish())}
            >
              Clear Wishlist
            </button>
          )}
        </div>

        {wishedProducts.length === 0 ? (
          <div className="empty-wishlist">
            <div className="empty-icon">♡</div>
            <h2>Your Wishlist is Empty</h2>
            <p>You haven't saved any products yet.</p>
            <Link to="/" className="continue-btn">
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="wishlist-grid">

            {wishedProducts.map((product) => (
              <div className="wishlist-card" key={product.id}>

                <img
                  src={product.image}
                  alt={product.title}
                  className="wishlist-image"
                />

                <div className="wishlist-info">
                  <span className="wishlist-category">
                    {product.category}
                  </span>

                  <h3>{product.title}</h3>

                  <h2>Rs. {product.price}</h2>

                  <div className="wishlist-actions">
                    <Link
                      to={`/product/${product.id}`}
                      className="view-btn"
                    >
                      View Product
                    </Link>

                    <button
                      className="remove-btn"
                      onClick={() =>
                        dispatch(toggleWish(product.id))
                      }
                    >
                      Remove
                    </button>
                  </div>
                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default WishlistPage;
