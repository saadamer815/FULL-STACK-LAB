

import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";

import {
  selectCartItems,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart
} from "../store/cartSlice";

function CartPage() {
  const cartItems = useSelector(selectCartItems);
  const dispatch = useDispatch();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">

      <h1>Shopping Cart</h1>
      <p>Review your selected products.</p>

      {cartItems.length === 0 ? (

        <div className="empty-cart">
          <h2>Your Cart is Empty</h2>
          <p>Add some products to start shopping.</p>

          <Link to="/" className="continue-btn">
            Continue Shopping
          </Link>
        </div>

      ) : (

        <>
          <div className="cart-grid">

            {cartItems.map(item => (

              <div className="cart-card" key={item.id}>

                <img
                  src={item.image}
                  alt={item.title}
                />

                <div className="cart-info">

                  <h3>{item.title}</h3>

                  <p>Rs. {item.price}</p>

                  <div className="quantity-control">

                    <button
                      onClick={() =>
                        dispatch(decreaseQuantity(item.id))
                      }
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        dispatch(increaseQuantity(item.id))
                      }
                    >
                      +
                    </button>

                  </div>

                  <p>
                    Subtotal: Rs. {item.price * item.quantity}
                  </p>

                  <button
                    className="remove-btn"
                    onClick={() =>
                      dispatch(removeFromCart(item.id))
                    }
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>

          <div className="cart-summary">

            <h2>Order Summary</h2>

            <h3>Total: Rs. {total}</h3>

            <Link to="/checkout" className="checkout-btn">
              Proceed to Checkout
            </Link>

            <button
              className="clear-btn"
              onClick={() => dispatch(clearCart())}
            >
              Clear Cart
            </button>

          </div>
        </>

      )}

    </div>
  );
}

export default CartPage;
