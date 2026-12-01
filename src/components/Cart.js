import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import formatPrice from "../formatPrice";
import ProductImage from "./ProductImage";
import "../Cart.css";
export default function Cart() {
  const { cart, updateQuantity, removeFromCart, total, totalItems } =
    useContext(CartContext);
  return (
    <section className="page-section">
      <span className="eyebrow">A TU GUSTO</span>
      <h1>Tu carrito</h1>
      {cart.length === 0 ? (
        <div className="empty-state">
          <h2>Tu carrito está vacío.</h2>
          <p>Encuentra tu favorita y empieza a armar tu pedido.</p>
          <Link to="/" className="button primary">
            Explorar el menú
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-card">
            {cart.map((pizza) => (
              <article key={pizza.id} className="cart-item">
                <ProductImage pizza={pizza} className="cart-item-img" />
                <div className="cart-item-details">
                  <h2>{pizza.name}</h2>
                  <p>{formatPrice(pizza.price)} por unidad</p>
                  <div className="quantity-controls">
                    <button
                      aria-label={`Restar una ${pizza.name}`}
                      disabled={pizza.quantity <= 1}
                      onClick={() =>
                        updateQuantity(pizza.id, pizza.quantity - 1)
                      }
                    >
                      −
                    </button>
                    <span aria-label={`Cantidad de ${pizza.name}`}>
                      {pizza.quantity}
                    </span>
                    <button
                      aria-label={`Sumar una ${pizza.name}`}
                      disabled={pizza.quantity >= 99}
                      onClick={() =>
                        updateQuantity(pizza.id, pizza.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="text-button"
                    aria-label={`Eliminar ${pizza.name}`}
                    onClick={() => removeFromCart(pizza.id)}
                  >
                    Eliminar
                  </button>
                </div>
                <strong className="item-subtotal">
                  {formatPrice(pizza.price * pizza.quantity)}
                </strong>
              </article>
            ))}
          </div>
          <aside className="order-summary">
            <h2>Resumen del pedido</h2>
            <p>
              {totalItems} {totalItems === 1 ? "pizza" : "pizzas"}
            </p>
            <div className="summary-total">
              <span>Total</span>
              <strong>{formatPrice(total)}</strong>
            </div>
            <p className="muted">
              El pago es una simulación para este portafolio.
            </p>
            <Link className="button primary" to="/checkout">
              Continuar al pago
            </Link>
            <Link className="details-link" to="/">
              Seguir eligiendo
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}
