import  React from 'react';
import { Routes, Route } from "react-router-dom";
import './App.css'

import Home from './Pages/Home';
import Product from './Pages/Product';
import Contact from './Pages/Contact';
import About from './Pages/About';
 import Cart from './Pages/Cart';
import ProductInfo from './Pages/productinfo';
function App() {
 

  return (
    <>

     
        <Routes>
          <Route path="/" element={<Home  />} />
          <Route path="/Product" element={<Product   />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/About" element={<About />} />
         <Route path="/cart" element={<Cart />} />
         <Route path="/product/:id" element={<ProductInfo />} />


        </Routes>
 
    </>
  )
}

export default App;
