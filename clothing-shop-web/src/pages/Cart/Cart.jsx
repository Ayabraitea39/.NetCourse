import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Minus, Plus, Trash2 } from "lucide-react";
import { API_URL, SHIPPING_FEE } from "../../config";
import { useCart } from "./CartContext";
import "./Cart.css";

const EMPTY_FORM = {
  email: "",
  country: "",
  firstName: "",
  lastName: "",
  address: "",
  city: "",
  phone: "",
  notes: "",
};

function Cart() {
  const { items, subtotal, changeQuantity, removeItem, clearCart } = useCart();
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [placedOrder, setPlacedOrder] = useState(null);

  const shipping = items.length > 0 ? SHIPPING_FEE : 0;
  const total = subtotal + shipping;

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function readError(res) {
    const text = await res.text();
    return text.replace(/^"|"$/g, "") || "Something went wrong.";
  }

  async function placeOrder(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      // 1. Save the customer (an existing email returns the same customer)
      const customerRes = await fetch(`${API_URL}/api/customers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: `${form.firstName} ${form.lastName}`.trim(),
          email: form.email,
          phone: form.phone,
          city: form.city,
        }),
      });
      if (!customerRes.ok) throw new Error(await readError(customerRes));
      const customer = await customerRes.json();

      // 2. Create the order (the API checks and reduces stock)
      const orderRes = await fetch(`${API_URL}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerId: customer.id,
          items: items.map((i) => ({ productId: i.id, quantity: i.quantity })),
        }),
      });
      if (!orderRes.ok) throw new Error(await readError(orderRes));
      const order = await orderRes.json();

      clearCart();
      setPlacedOrder(order);
    } catch (err) {
      setError(err.message || "Could not place the order.");
    } finally {
      setSubmitting(false);
    }
  }

  if (placedOrder) {
    return (
      <section className="cart-page cart-done">
        <h1>Thank you!</h1>
        <p>
          Your order <strong>#{placedOrder.id}</strong> was placed. You will pay{" "}
          <strong>${(placedOrder.total + SHIPPING_FEE).toFixed(2)}</strong> in
          cash on delivery.
        </p>
        <Link to="/shop" className="place-btn done-btn">
          Continue shopping
        </Link>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="cart-page cart-done">
        <h1>Your bag is empty</h1>
        <p>Add something you like and it will show up here.</p>
        <Link to="/shop" className="place-btn done-btn">
          Go to the shop
        </Link>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <div className="cart-title">
        <Link to="/shop" className="back-link" aria-label="Back to shop">
          <ArrowLeft size={36} />
        </Link>
        <h1>Your bag</h1>
      </div>

      <form className="cart-layout" onSubmit={placeOrder}>
        <div className="cart-main">
          <h2>Contact</h2>
          <input
            className="field"
            type="email"
            name="email"
            placeholder="Email *"
            value={form.email}
            onChange={update}
            required
          />

          <h2>Delivery</h2>
          <input
            className="field"
            name="country"
            placeholder="Country *"
            value={form.country}
            onChange={update}
            required
          />
          <div className="field-row">
            <input
              className="field"
              name="firstName"
              placeholder="First name *"
              value={form.firstName}
              onChange={update}
              required
            />
            <input
              className="field"
              name="lastName"
              placeholder="Last name *"
              value={form.lastName}
              onChange={update}
              required
            />
          </div>
          <input
            className="field"
            name="address"
            placeholder="Address *"
            value={form.address}
            onChange={update}
            required
          />
          <div className="field-row">
            <input
              className="field"
              name="city"
              placeholder="City *"
              value={form.city}
              onChange={update}
              required
            />
            <input
              className="field"
              type="tel"
              name="phone"
              placeholder="Phone number *"
              value={form.phone}
              onChange={update}
              required
            />
          </div>

          <h2>Payment</h2>
          <label className="pay-option">
            <input type="radio" checked readOnly />
            Cash on delivery
          </label>

          <textarea
            className="field"
            name="notes"
            placeholder="Order notes"
            rows={4}
            value={form.notes}
            onChange={update}
          />
        </div>

        <aside className="summary">
          <h2>Order summary</h2>

          {items.map((i) => (
            <div className="summary-item" key={i.id}>
              <img src={`${API_URL}${i.imageUrl}`} alt={i.name} />
              <div className="summary-info">
                <p className="summary-name">{i.name}</p>
                <p className="summary-meta">${i.price.toFixed(2)}</p>
                <div className="qty">
                  <button type="button" onClick={() => changeQuantity(i.id, -1)}>
                    <Minus size={14} />
                  </button>
                  <span>{i.quantity}</span>
                  <button
                    type="button"
                    onClick={() => changeQuantity(i.id, 1)}
                    disabled={i.quantity >= i.stock}
                  >
                    <Plus size={14} />
                  </button>
                  <button
                    type="button"
                    className="remove"
                    onClick={() => removeItem(i.id)}
                    aria-label="Remove"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <span className="summary-line">
                ${(i.price * i.quantity).toFixed(2)}
              </span>
            </div>
          ))}

          <div className="totals">
            <div><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div><span>Shipping</span><span>${shipping.toFixed(2)}</span></div>
            <div className="grand">
              <span>Total</span><span>${total.toFixed(2)}</span>
            </div>
          </div>

          {error && <p className="form-error">{error}</p>}

          <button className="place-btn" type="submit" disabled={submitting}>
            {submitting ? "Placing order..." : "Place order"}
          </button>
        </aside>
      </form>
    </section>
  );
}

export default Cart;