
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";

import {
  selectCartItems,
  clearCart
} from "../store/cartSlice";

function CheckoutPage() {
  const cartItems = useSelector(selectCartItems);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    payment: "Cash on Delivery"
  });

  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  // JavaScript Form Validation
  function validateForm() {
    let newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    } else if (!/^[a-zA-Z ]{3,}$/.test(form.name.trim())) {
      newErrors.name = "Enter a valid name";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      newErrors.email = "Enter a valid email address";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9+ -]{10,15}$/.test(form.phone)) {
      newErrors.phone = "Enter a valid phone number";
    }

    if (!form.address.trim()) {
      newErrors.address = "Delivery address is required";
    } else if (form.address.trim().length < 10) {
      newErrors.address = "Address must be at least 10 characters";
    }

    if (!form.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!terms) {
      newErrors.terms = "Please accept Terms and Conditions";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (cartItems.length === 0) {
      setMessage("Your cart is empty!");
      return;
    }

    if (!validateForm()) {
      return;
    }

    setMessage(
      "Order placed successfully! Thank you, " + form.name
    );

    dispatch(clearCart());
  }

  if (cartItems.length === 0 && !message) {
    return (
      <div className="checkout-container">
        <h2>Your cart is empty.</h2>
        <Link to="/">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="checkout-container">

      <h1>Checkout Form</h1>

      <p>Please enter your details to complete your order.</p>

      {message ? (

        <div className="success-message">
          <h2>Order Confirmation</h2>
          <p>{message}</p>

          <button onClick={() => navigate("/")}>
            Back to Home
          </button>
        </div>

      ) : (

        <form
          onSubmit={handleSubmit}
          className="checkout-form"
          noValidate
        >

          <label>Full Name</label>
          <div>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
            />
            {errors.name && <small className="error-text">{errors.name}</small>}
          </div>

          <label>Email Address</label>
          <div>
            <input
              type="text"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <small className="error-text">{errors.email}</small>}
          </div>

          <label>Phone Number</label>
          <div>
            <input
              type="text"
              name="phone"
              placeholder="Enter phone number"
              value={form.phone}
              onChange={handleChange}
            />
            {errors.phone && <small className="error-text">{errors.phone}</small>}
          </div>

          <label>Delivery Address</label>
          <div>
            <textarea
              name="address"
              placeholder="Enter your complete address"
              value={form.address}
              onChange={handleChange}
              rows="3"
            />
            {errors.address && <small className="error-text">{errors.address}</small>}
          </div>

          <label>City</label>
          <div>
            <input
              type="text"
              name="city"
              placeholder="Enter your city"
              value={form.city}
              onChange={handleChange}
            />
            {errors.city && <small className="error-text">{errors.city}</small>}
          </div>

          <label>Payment Method</label>

          <div className="payment-options">

            <label>
              <input
                type="radio"
                name="payment"
                value="Cash on Delivery"
                checked={form.payment === "Cash on Delivery"}
                onChange={handleChange}
              />
              Cash on Delivery
            </label>

            <label>
              <input
                type="radio"
                name="payment"
                value="Bank Transfer"
                checked={form.payment === "Bank Transfer"}
                onChange={handleChange}
              />
              Bank Transfer
            </label>

            <label>
              <input
                type="radio"
                name="payment"
                value="Credit/Debit Card"
                checked={form.payment === "Credit/Debit Card"}
                onChange={handleChange}
              />
              Credit/Debit Card
            </label>

          </div>

          <div className="checkout-total">
            Total Amount: Rs. {total}
          </div>

          <div className="terms-box">

            <label className="terms-label">
              <input
                type="checkbox"
                checked={terms}
                onChange={(e) => setTerms(e.target.checked)}
              />

              I agree to the Terms and Conditions
            </label>

            {errors.terms && (
              <small className="error-text">{errors.terms}</small>
            )}

            <p>
              By placing this order, I confirm that my
              information is correct. I agree to the
              shopping policies, delivery terms and
              payment conditions of Mini Shop.
            </p>

          </div>

          <button type="submit">
            Place Order
          </button>

        </form>
      )}

    </div>
  );
}

export default CheckoutPage;
