import { StrictMode } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";
import { CART_STORAGE_KEY } from "./context/CartContext";

function renderApp() {
  return render(<StrictMode><App /></StrictMode>);
}

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState({}, "", "/");
});

function addNapolitana() {
  fireEvent.click(
    screen.getByRole("button", { name: "Agregar Napolitana al carrito" }),
  );
}
function openCart(quantity) {
  fireEvent.click(
    screen.getByRole("link", { name: `Ver carrito, ${quantity} pizzas` }),
  );
}

test("muestra las seis pizzas y sus enlaces de detalle", () => {
  renderApp();
  expect(
    screen.getByRole("heading", { name: "Nuestro menú" }),
  ).toBeInTheDocument();
  expect(
    screen.getAllByRole("button", { name: /Agregar .* al carrito/ }),
  ).toHaveLength(6);
});

test("agrega pizzas, actualiza cantidades y elimina productos calculando el total", () => {
  renderApp();
  addNapolitana();
  addNapolitana();
  fireEvent.click(
    screen.getByRole("button", { name: "Agregar Española al carrito" }),
  );
  openCart(3);
  expect(screen.getByText("$19.150")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Sumar una Napolitana" }));
  expect(screen.getByText("$25.100")).toBeInTheDocument();
  fireEvent.click(
    screen.getByRole("button", { name: "Restar una Napolitana" }),
  );
  expect(screen.getByText("$19.150")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Eliminar Napolitana" }));
  expect(
    screen.getByRole("link", { name: "Ver carrito, 1 pizzas" }),
  ).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Eliminar Española" }));
  expect(screen.getByText("Tu carrito está vacío.")).toBeInTheDocument();
  expect(
    screen.queryByRole("link", { name: "Continuar al pago" }),
  ).not.toBeInTheDocument();
});

test("conserva el carrito al reiniciar la aplicación", () => {
  const view = renderApp();
  addNapolitana();
  openCart(1);
  view.unmount();
  renderApp();
  expect(
    screen.getByRole("heading", { name: "Napolitana" }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: "Ver carrito, 1 pizzas" }),
  ).toBeInTheDocument();
});

test("un carrito con JSON corrupto no impide abrir el menú", () => {
  localStorage.setItem(CART_STORAGE_KEY, "{invalid");
  renderApp();
  expect(
    screen.getByRole("heading", { name: "Nuestro menú" }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: "Ver carrito, 0 pizzas" }),
  ).toBeInTheDocument();
});

test("restaura precios del catálogo y descarta cantidades inválidas o productos desconocidos", () => {
  localStorage.setItem(
    CART_STORAGE_KEY,
    JSON.stringify([
      { id: "P001", quantity: 2, price: 1 },
      { id: "P002", quantity: -1 },
      { id: "P003", quantity: 100 },
      { id: "inexistente", quantity: 5 },
      null,
    ]),
  );
  window.history.replaceState({}, "", "/cart");
  renderApp();
  expect(
    screen.getByRole("link", { name: "Ver carrito, 2 pizzas" }),
  ).toBeInTheDocument();
  expect(screen.getAllByText("$11.900")).toHaveLength(2);
  expect(
    screen.getByRole("button", { name: "Eliminar Napolitana" }),
  ).toBeInTheDocument();
  expect(
    screen.queryByRole("button", { name: "Eliminar Española" }),
  ).not.toBeInTheDocument();
});

test("permite agregar desde el detalle y volver al carrito", () => {
  renderApp();
  fireEvent.click(
    screen.getByRole("link", { name: "Ver detalles de Napolitana" }),
  );
  expect(
    screen.getByRole("heading", { name: "Napolitana", level: 1 }),
  ).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Agregar al carrito" }));
  fireEvent.click(screen.getByRole("link", { name: "Ver mi pedido" }));
  expect(
    screen.getByRole("heading", { name: "Tu carrito" }),
  ).toBeInTheDocument();
});

test("el pago simulado muestra una confirmación explícita y vacía el carrito", () => {
  renderApp();
  addNapolitana();
  openCart(1);
  fireEvent.click(screen.getByRole("link", { name: "Continuar al pago" }));
  expect(
    screen.getByText(/No se envían pedidos ni se realizan cobros/),
  ).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Simular pago" })).toBeDisabled();
  fireEvent.change(screen.getByLabelText("Tu nombre"), {
    target: { value: "Paolo" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Simular pago" }));
  expect(
    screen.getByRole("heading", { name: "¡Tu pedido de prueba está listo!" }),
  ).toBeInTheDocument();
  expect(screen.getByText("Pago simulado")).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: "Descargar resumen" }),
  ).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem(CART_STORAGE_KEY))).toEqual([]);
});

test("una ruta inexistente permite volver al menú", () => {
  window.history.replaceState({}, "", "/no-existe");
  renderApp();
  expect(
    screen.getByRole("heading", { name: "Página no encontrada" }),
  ).toBeInTheDocument();
  fireEvent.click(screen.getByRole("link", { name: "Volver al menú" }));
  expect(
    screen.getByRole("heading", { name: "Nuestro menú" }),
  ).toBeInTheDocument();
});
