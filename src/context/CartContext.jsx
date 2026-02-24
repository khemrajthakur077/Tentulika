import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [cartCount, setCartCount] = useState(0);

  const setCountFromAPI = (count) => {
    setCartCount(count);
  };

  const incrementCart = () => {
    setCartCount(prev => prev + 1);
  };

  const decrementCart = () => {
    setCartCount(prev => (prev > 0 ? prev - 1 : 0));
  };

   
 useEffect(()=>{
  fetch("https://api-1-ov0d.onrender.com/products")
 .then((req) => req.json())
 .then((data) =>  {
  //console.log(data);
    setProducts(data);
 }); 
 } ,[])


  return (
    <CartContext.Provider
      value={{ cartCount, incrementCart, decrementCart, setCountFromAPI ,products }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
