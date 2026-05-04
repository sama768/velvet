import React, { createContext, useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext.jsx";

export const CartContext = createContext();

const getFavoritesStorageKey = (user) => (user ? `favoritesItems_${user.id}` : "favoritesItems_guest");
const getCartStorageKey = (user) => (user ? `cartItems_${user.id}` : "cartItems_guest");

export default function CartProvider({ children }) {
  const { currentUser } = useContext(AuthContext);

  const [favorites, setFavorites] = useState([]);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    if (!currentUser) {
      setFavorites([]);
      setCartItems([]);
      return;
    }

    const savedFav = localStorage.getItem(getFavoritesStorageKey(currentUser));
    const savedCart = localStorage.getItem(getCartStorageKey(currentUser));

    setFavorites(savedFav ? JSON.parse(savedFav) : []);
    setCartItems(savedCart ? JSON.parse(savedCart) : []);
  }, [currentUser]);

  const addToFavorites = (item) => {
    setFavorites((prev) => {
      if (prev.some((i) => i.id === item.id)) return prev; //check if item already in favorites
      return [...prev, item];
    });
  };

  const removeFromFavorites = (id) => {
    setFavorites((prev) => prev.filter((i) => i.id !== id));
  };

  // cart
  // increaseQuantity
  const increaseQuantity = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  // decreaseQuantity
  const decreaseQuantity = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      ),
    );
  };

  // removeFromCart
  const removeFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const addToCart = (item, quantity = 1) => {   // Add item to cart with specified quantity
    setCartItems((prevItems) => [...prevItems, { ...item, quantity }]);
  };

  useEffect(() => {
    if (!currentUser) return;
    localStorage.setItem(getCartStorageKey(currentUser), JSON.stringify(cartItems));
  }, [cartItems, currentUser]);

  useEffect(() => {
    if (!currentUser) return;
    localStorage.setItem(getFavoritesStorageKey(currentUser), JSON.stringify(favorites));
  }, [favorites, currentUser]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        addToFavorites,
        favorites,
        removeFromFavorites,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
