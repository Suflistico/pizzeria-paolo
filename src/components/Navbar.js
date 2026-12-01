import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FaPizzaSlice, FaShoppingCart } from "react-icons/fa";
import { CartContext } from "../context/CartContext";
import "../Navbar.css";
export default function Navbar() {
  const { totalItems } = useContext(CartContext);
  return (
    <header className="navbar">
      <Link className="brand" to="/" aria-label="Pizzería Paolo, inicio">
        <FaPizzaSlice aria-hidden="true" />
        <span>
          Pizzería Paolo<small>Hecha para compartir</small>
        </span>
      </Link>
      <nav aria-label="Navegación principal">
        <Link className="menu-link" to="/">
          Menú
        </Link>
        <Link
          to="/cart"
          className="cartLink"
          aria-label={`Ver carrito, ${totalItems} pizzas`}
        >
          <FaShoppingCart aria-hidden="true" />
          <span>Mi pedido</span>
          <span className="cartCount">{totalItems}</span>
        </Link>
      </nav>
    </header>
  );
}
