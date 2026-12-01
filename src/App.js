import React, { useContext, useEffect } from "react";
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import Home from "./components/Home";
import PizzaDetails from "./components/PizzaDetails";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { CartContext, CartProvider } from "./context/CartContext";
import "./App.css";
function RouteScroll() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
function StorageNotice() {
  const { storageError } = useContext(CartContext);
  return storageError ? (
    <p role="alert" className="notice">
      Tu navegador no permite guardar el carrito. Se perderá al cerrar o
      recargar esta página.
    </p>
  ) : null;
}
export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <RouteScroll />
        <a className="skip-link" href="#main-content">
          Saltar al contenido
        </a>
        <Navbar />
        <main id="main-content">
          <StorageNotice />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pizza/:id" element={<PizzaDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route
              path="*"
              element={
                <section className="page-section empty-state">
                  <h1>Página no encontrada</h1>
                  <Link className="button primary" to="/">
                    Volver al menú
                  </Link>
                </section>
              }
            />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </CartProvider>
  );
}
