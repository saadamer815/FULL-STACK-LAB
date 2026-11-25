

import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

import { selectWishIds } from "../store/wishlistSlice";
import { selectCartItems } from "../store/cartSlice";

function Navbar() {
  const wishIds = useSelector(selectWishIds);
  const cartItems = useSelector(selectCartItems);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="navbar">

      <NavLink to="/" className="brand">
        Mini Shop
      </NavLink>

      <NavLink to="/">Home</NavLink>

      <NavLink to="/wishlist">
        Wishlist ({wishIds.length})
      </NavLink>

      <NavLink to="/cart">
        Cart ({cartCount})
      </NavLink>

    </nav>
  );
}

export default Navbar;
