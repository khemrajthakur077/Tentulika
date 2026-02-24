import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  const { setCountFromAPI, decrementCart } = useContext(CartContext);
 
  useEffect(() => {
    fetch("https://api-1-ov0d.onrender.com/cart")
      .then(res => res.json())
      .then(data => {
        setCartItems(data);
        setCountFromAPI(data.length);  
      });
  });
 
  const increaseQty = (item) => {
    fetch(`https://api-1-ov0d.onrender.com/cart/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ qty: item.qty + 1 })
    }).then(() => {
      setCartItems(prev =>
        prev.map(i =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i
        )
      );
    });
  };

 
  const decreaseQty = (item) => {
    if (item.qty === 1) return;

    fetch(`https://api-1-ov0d.onrender.com/cart/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ qty: item.qty - 1 })
    }).then(() => {
      setCartItems(prev =>
        prev.map(i =>
          i.id === item.id ? { ...i, qty: i.qty - 1 } : i
        )
      );
    });
  };
 
  const removeItem = (id) => {
    fetch(`https://api-1-ov0d.onrender.com/cart/${id}`, {
      method: "DELETE"
    }).then(() => {
      setCartItems(prev => prev.filter(item => item.id !== id));
      decrementCart();  
    });
  };

 
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="max-w-5xl mx-auto p-6">

      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate("/")}
          className="px-4 py-2 bg-gray-200 rounded"
        >
          ← Back
        </button>
        <h1 className="text-2xl font-semibold">My Cart</h1>
      </div>

      {cartItems.length === 0 && <p>Your cart is empty</p>}

      {cartItems.map(item => (
        <div key={item.id} className="flex gap-4 border-b py-4">
          <img src={item.image} alt="" className="w-24 h-24 rounded" />

          <div className="flex-1">
            <h3 className="font-semibold">{item.cardtitle}</h3>
            <p className="text-sm text-gray-600">{item.description}</p>

            <p className="mt-1 font-medium">
              ₹{item.price} × {item.qty} = ₹{item.price * item.qty}
            </p>

            <div className="flex items-center gap-3 mt-2">
              <button onClick={() => decreaseQty(item)}>−</button>
              <span>{item.qty}</span>
              <button onClick={() => increaseQty(item)}>+</button>

              <button
                onClick={() => removeItem(item.id)}
                className="ml-4 text-red-600 text-sm"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      ))}

      {cartItems.length > 0 && (
        <div className="text-right mt-6">
          <h2 className="text-xl font-semibold">
            Total: ₹{totalPrice}
          </h2>
        </div>
      )}
    </div>
  );
};

export default Cart;
