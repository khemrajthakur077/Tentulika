 
import Card from "../Component/card";
 
import Custom from "../Component/Custom";
 import Navbar from "../Component/Navbar";
import Inquiry from "../Component/Inquiry";
import Gallery from "../Component/Gallery";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
 
const Product = () => {
 const {products} = useContext(CartContext);
  return (
    <>
       <Navbar>
          <section className=" py-10 px-8">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((item, index) => (
            <Card
              key={index}
              id={item.id}
              image={item.image}
              imgalt={item.imgalt}
              cardtitle={item.cardtitle}
              description={item.description}
              price={item.price}
            />
          ))}
        </div>

      </section>
      
      <Custom/>
      <Gallery/>
      <Inquiry/>

  </Navbar>

    
    </>
  )
}

export default Product