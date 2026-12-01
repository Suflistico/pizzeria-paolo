import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import formatPrice from "../formatPrice";
import ProductImage from "./ProductImage";
export default function PizzaCard({ pizza }) {
  const { addToCart, cart } = useContext(CartContext);
  const [added, setAdded] = useState(false);
  const quantity = cart.find((item) => item.id === pizza.id)?.quantity || 0;
  return (
    <article className="pizza-card">
      <Link to={`/pizza/${pizza.id}`} tabIndex={-1} aria-hidden="true">
        <ProductImage pizza={pizza} decorative lazy />
      </Link>
      <div className="pizza-card-content">
        <h3>{pizza.name}</h3>
        <p className="ingredients-preview">{pizza.ingredients.join(", ")}.</p>
        <p className="pizza-card-price">{formatPrice(pizza.price)}</p>
        <button
          className="button primary"
          disabled={quantity >= 99}
          onClick={() => {
            addToCart(pizza);
            setAdded(true);
          }}
          aria-label={`Agregar ${pizza.name} al carrito`}
        >
          {quantity >= 99 ? "Límite de 99 unidades" : "Agregar al carrito"}
        </button>
        <span className="added-message" aria-live="polite">
          {added && quantity > 0
            ? `${quantity} en tu carrito`
            : String.fromCharCode(160)}
        </span>
        <Link className="details-link" to={`/pizza/${pizza.id}`}>
          Ver detalles de {pizza.name}
        </Link>
      </div>
    </article>
  );
}
