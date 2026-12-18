import { useLocalStorage } from "./useLocalStorage";
import { orders as mockOrders } from "../data/orders";

/**
 * Custom hook: historial de pedidos del usuario.
 * Combina los pedidos simulados del "back-end" con los que el usuario realiza en el
 * checkout (guardados en localStorage) y expone `placeOrder` para registrar uno nuevo.
 */
export function useOrderHistory(user) {
  const [placedOrders, setPlacedOrders] = useLocalStorage(`rp-orders-${user?.id ?? "guest"}`, []);

  const orders = [...placedOrders, ...mockOrders.filter((o) => o.userId === user?.id)].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  const placeOrder = ({ items, subtotal, shipping, total, paymentMethod }) => {
    const order = {
      id: `RP-${Date.now().toString().slice(-6)}`,
      userId: user.id,
      date: new Date().toISOString(),
      status: "En preparación",
      paymentMethod,
      items: items.map(({ id, title, author, price, quantity }) => ({ bookId: id, title, author, price, quantity })),
      subtotal,
      shipping,
      total,
    };
    setPlacedOrders((current) => [order, ...current]);
    return order;
  };

  const totalSpent = orders.filter((o) => o.status !== "Cancelado").reduce((sum, o) => sum + o.total, 0);
  const booksBought = orders
    .filter((o) => o.status !== "Cancelado")
    .reduce((sum, o) => sum + o.items.reduce((s, it) => s + it.quantity, 0), 0);

  return { orders, lastOrders: orders.slice(0, 5), placeOrder, totalSpent, booksBought };
}
