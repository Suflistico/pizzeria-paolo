import React from "react";
import pizzas from "../data/pizzas.json";
import PizzaCard from "./PizzaCard";
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">PIZZERÍA PAOLO</span>
          <h1>
            Tu próxima pizza favorita
            <br />
            te espera aquí.
          </h1>
          <p>Elige tus sabores, arma tu pedido y comparte un buen momento.</p>
          <a className="button primary" href="#menu">
            Ver nuestras pizzas
          </a>
        </div>
      </section>
      <section className="menu-section" id="menu" aria-labelledby="menu-title">
        <div className="section-heading">
          <div>
            <span className="eyebrow">ELIGE TU FAVORITA</span>
            <h2 id="menu-title">Nuestro menú</h2>
          </div>
          <p>
            6 sabores · Precios en pesos chilenos
            <br />
            <small>Fotografías ilustrativas</small>
          </p>
        </div>
        <div className="pizza-list">
          {pizzas.map((pizza) => (
            <PizzaCard key={pizza.id} pizza={pizza} />
          ))}
        </div>
      </section>
    </>
  );
}
