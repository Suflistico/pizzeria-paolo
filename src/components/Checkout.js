import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import formatPrice from "../formatPrice";
export default function Checkout() {
  const { cart, total, clearCart } = useContext(CartContext);
  const [customer, setCustomer] = useState("");
  const [notes, setNotes] = useState("");
  const [summary, setSummary] = useState(null);
  useEffect(() => {
    if (summary) window.scrollTo(0, 0);
  }, [summary]);
  if (!cart.length && !summary)
    return (
      <section className="page-section empty-state">
        <h1>Agrega una pizza para preparar tu pedido</h1>
        <Link className="button primary" to="/">
          Ver menú
        </Link>
      </section>
    );
  function downloadSummary() {
    const text = [
      "PIZZERÍA PAOLO · PEDIDO DE DEMOSTRACIÓN",
      "Pago simulado. No se ha realizado ningún cobro ni enviado un pedido.",
      "",
      `Nombre: ${summary.customer}`,
      ...summary.cart.map(
        (pizza) =>
          `${pizza.quantity} × ${pizza.name}: ${formatPrice(pizza.price * pizza.quantity)}`,
      ),
      `Total simulado: ${formatPrice(summary.total)}`,
      summary.notes ? `Notas: ${summary.notes}` : "",
    ].join("\n");
    const url = URL.createObjectURL(
      new Blob([text], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "pedido-demo-pizzeria-paolo.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <section className="page-section checkout">
      <span className="eyebrow">
        {summary ? "SIMULACIÓN COMPLETADA" : "ÚLTIMO VISTAZO"}
      </span>
      <h1>
        {summary ? "¡Tu pedido de prueba está listo!" : "Finaliza tu pedido"}
      </h1>
      <p className="notice">
        Demostración de portafolio. No se envían pedidos ni se realizan cobros.
      </p>
      {summary ? (
        <div className="order-summary">
          <span className="demo-badge">Pago simulado</span>
          <h2>Pedido de {summary.customer}</h2>
          <ul className="checkout-items">
            {summary.cart.map((pizza) => (
              <li key={pizza.id}>
                <span>
                  {pizza.quantity} × {pizza.name}
                </span>
                <strong>{formatPrice(pizza.price * pizza.quantity)}</strong>
              </li>
            ))}
          </ul>
          {summary.notes && <p>Notas: {summary.notes}</p>}
          <div className="summary-total">
            <span>Total simulado</span>
            <strong>{formatPrice(summary.total)}</strong>
          </div>
          <button className="button primary" onClick={downloadSummary}>
            Descargar resumen
          </button>
          <Link className="details-link" to="/">
            Volver al menú
          </Link>
        </div>
      ) : (
        <form
          className="order-summary"
          onSubmit={(event) => {
            event.preventDefault();
            if (customer.trim()) {
              setSummary({
                customer: customer.trim(),
                notes: notes.trim(),
                cart: cart.map((pizza) => ({ ...pizza })),
                total,
              });
              clearCart();
            }
          }}
        >
          <label htmlFor="customer">Tu nombre</label>
          <input
            id="customer"
            autoComplete="given-name"
            required
            maxLength={80}
            value={customer}
            onChange={(event) => setCustomer(event.target.value)}
          />
          <label htmlFor="notes">Notas para el pedido (opcional)</label>
          <textarea
            id="notes"
            rows={3}
            maxLength={500}
            placeholder="Por ejemplo: cortar en 8 porciones"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
          />
          <ul className="checkout-items">
            {cart.map((pizza) => (
              <li key={pizza.id}>
                <span>
                  {pizza.quantity} × {pizza.name}
                </span>
                <strong>{formatPrice(pizza.price * pizza.quantity)}</strong>
              </li>
            ))}
          </ul>
          <div className="summary-total">
            <span>Total</span>
            <strong>{formatPrice(total)}</strong>
          </div>
          <p className="muted">
            No necesitas datos de tarjeta para probar esta compra.
          </p>
          <button
            className="button primary"
            type="submit"
            disabled={!customer.trim()}
          >
            Simular pago
          </button>
          <Link className="details-link" to="/cart">
            Editar carrito
          </Link>
        </form>
      )}
    </section>
  );
}
