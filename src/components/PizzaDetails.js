import React, { useContext } from "react";
import { Link, useParams } from "react-router-dom";
import pizzas from "../data/pizzas.json";
import { CartContext } from "../context/CartContext";
import formatPrice from "../formatPrice";
import ProductImage from "./ProductImage";
import "../PizzaDetails.css";
export default function PizzaDetails() {
  const { id } = useParams();
  const { addToCart, cart } = useContext(CartContext);
  const pizza = pizzas.find((item) => item.id === id);
  if (!pizza)
    return (
      <section className="page-section empty-state">
        <h1>Pizza no encontrada</h1>
        <Link to="/" className="button primary">
          Volver al menú
        </Link>
      </section>
    );
  const quantity = cart.find((item) => item.id === id)?.quantity || 0;
  return (
    <section className="page-section">
      <Link className="details-link" to="/">
        Volver al menú
      </Link>
      <article className="pizza-details">
        <ProductImage pizza={pizza} className="pizza-details-img" />
        <div>
          <span className="eyebrow">CONOCE TU PIZZA</span>
          <h1>{pizza.name}</h1>
          <p>{pizza.desc}</p>
          <h2>Ingredientes</h2>
          <ul className="ingredient-list">
            {pizza.ingredients.map((ingredient) => (
              <li key={ingredient}>{ingredient}</li>
            ))}
          </ul>
          <p className="pizza-price">{formatPrice(pizza.price)}</p>
          <button
            className="button primary"
            disabled={quantity >= 99}
            onClick={() => addToCart(pizza)}
          >
            Agregar al carrito
          </button>
          <p aria-live="polite">
            {quantity > 0
              ? `${quantity} en tu carrito`
              : String.fromCharCode(160)}
          </p>
          <Link className="details-link" to="/cart">
            Ver mi pedido
          </Link>
        </div>
      </article>
    </section>
  );
}
