import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
const Card = ({ id, image, imgalt, price, cardtitle, description }) => {
  const { incrementCart } = useContext(CartContext);
  //console.log(image, imgalt, price, cardtitle, description)

   const addToCart = () => {
    const product = {
      image,
      imgalt,
      cardtitle,
      description,
      price,
      qty: 1,
    };

    fetch("https://api-1-ov0d.onrender.com/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    })
    .then(() => {
      incrementCart();
      alert("Product added to cart ✅");
    });
  };


const navigate = useNavigate();
 const handleClick = () => {
    navigate(`/product/${id}`);
  };
      
  

  return (
    <div  onClick={handleClick}
    className="bg-white rounded-2xl shadow-md p-6 
      hover:shadow-xl cursor-pointer">
      {/* <div   className="cursor-pointer">  */}
      <img
        src={image}
        alt={imgalt}
        className="w-full h-48 object-cover rounded-lg mx-auto"
      />

      <h2 className="font-semibold text-lg mt-4">
        {cardtitle}
      </h2>

      <p className="text-gray-600 text-sm mt-1">
        {description}
      </p>
{/* </div> */}
      <div className="flex gap-4 mt-4">
        <button
          onClick={(e)=>{
            e.stopPropagation(); // Prevent card click
            addToCart();
          }}
          className="flex-1 bg-[#3b2f2f] text-white px-3 py-2 rounded-md text-sm hover:bg-[#2a1f1f] transition"
        >
          Add to Cart
        </button>
        <p className="text-gray-600 text-sm mt-1">
          {price}/-
        </p>

      </div>
    </div>
  );
};

export default Card;
