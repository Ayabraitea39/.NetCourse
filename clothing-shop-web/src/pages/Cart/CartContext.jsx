import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);

function loadItems() {
  try {
    return JSON.parse(localStorage.getItem("bag")) || [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadItems);

  useEffect(() => {
    localStorage.setItem("bag", JSON.stringify(items));
  }, [items]);

  function addItem(product) {
    setItems((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (found) {
        if (found.quantity >= product.stock) return prev;
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          imageUrl: product.imageUrl,
          categoryName: product.categoryName,
          stock: product.stock,
          quantity: 1,
        },
      ];
    });
  }

  function changeQuantity(id, delta) {
    setItems((prev) =>
      prev
        .map((i) =>
          i.id === id
            ? { ...i, quantity: Math.min(i.quantity + delta, i.stock) }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  }

  function removeItem(id) {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  function clearCart() {
    setItems([]);
  }

  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, count, subtotal, addItem, changeQuantity, removeItem, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}