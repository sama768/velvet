import React, { useContext, useState } from "react";
import { CartContext } from "../../components/context/CartContext";
import { AuthContext } from "../../components/context/AuthContext";
import { FaTrashAlt } from "react-icons/fa";
import "./cart.css";
import PageTransition from "../../components/PageTransition";
import toast from "react-hot-toast";

function Cart() {
  const { cartItems, increaseQuantity, decreaseQuantity, removeFromCart, addToCart, clearCart } =
    useContext(CartContext);
  const { isAuthenticated } = useContext(AuthContext);
  console.log(cartItems);

  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const isCartEmpty = cartItems.length === 0;   // Check if the cart is empty

  if (!isAuthenticated) {
    return (
      <PageTransition>
        <div className="checkout">
          <div className="ordersummary">
            <h1>Order Summary</h1>
            <p className="please_login_message">please log in to use</p>
          </div>
        </div>
      </PageTransition>
    );
  }

  const handleRemoveItem = (item) => { // Remove item from cart
    removeFromCart(item.id);

    toast((t) => (  // Show toast with undo option
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "10px",
          color: "black",
        }}
      >
        <span style={{ color: "black" }}>{`${item.title} removed.`}</span>
        <button    // Style for the undo button
          style={{
            background: "#1f3e43",
            border: "1px solid #ffffff",
            color: "white",
            padding: "8px 12px",
            cursor: "pointer",
            
          }}
          onClick={() => {
            addToCart(item, item.quantity || 1);
            toast.dismiss(t.id);
          }}
        >
          Undo
        </button>
      </div>
    ));
  };

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  return (
    <PageTransition>
      <div className="checkout">
        <div className="ordersummary">
          <h1>Order Summary</h1>

          <div className="items">
            {cartItems.length === 0 ? (
              <p>Your Cart is empty.</p>
            ) : (
              cartItems.map((item, index) => (
                <div className="item_cart" key={index}>
                  <div className="image_name">
                    <div className="img_item">
                      <img src={item.images[0]} alt="" />
                    </div>

                    <div className="content">
                      <h4>{item.title}</h4>
                      <p className="price_item">${item.price}</p>

                      <div className="quantity_control">
                        <button onClick={() => decreaseQuantity(item.id)}>
                          -
                        </button>
                        <span className="quantity">{item.quantity}</span>
                        <button onClick={() => increaseQuantity(item.id)}>
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemoveItem(item)} // Call the remove handler with the item to be removed
                    className="delete_item"
                  >
                    <FaTrashAlt />
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="bottom_summary">
            <div className="shop_table">
              <p>Total:</p>
              <span className="total_checkout">${total.toFixed(2)}</span>
            </div>

            <div className="button_div">
              {isCartEmpty && (   // Show message if cart is empty
                <p className="empty_cart_message">
                  Please add items to start your order 
                </p>
              )}
              <button
                className={isCartEmpty ? "empty_button" : ""}
                onClick={() => {   // Handle order placement
                  if (isCartEmpty) {
                    toast.error("Your cart is empty. Please add items.");
                    return;
                  }

                  toast.success("Order placed!");
                  clearCart();
                  setIsOrderPlaced(true);
                }}
                disabled={isOrderPlaced}
              >
                {isOrderPlaced ? "Order Placed" : "Place Order"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

export default Cart;
