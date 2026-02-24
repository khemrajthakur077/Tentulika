import {   useEffect, useState   } from "react";
import '../index.css'
import WhyTantulika from '../Component/WhyTantulika';
import Inquiry from '../Component/Inquiry';
import Gallery from '../Component/Gallery';
import Reveiw from '../Component/reveiw';
import AboutCompo from '../Component/AboutCompo';
import Custom from '../Component/Custom';
import Card from '../Component/card';
import Navbar from '../Component/Navbar';
 

const Home = () => {
    const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://api-1-ov0d.onrender.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);


  return (
    <>
    <Navbar>
      <section
        className="w-full h-screen bg-cover bg-center"
        style={{ backgroundImage: "url('/cover page.png')" }}     >
        <div className="w-full h-full bg-black/50 flex items-center justify-center px-3">
          <div className="text-center text-white max-w-2xl mx-auto">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              Handcrafted Tradition, Modern Style
            </h1>
            <p className="md:text-lg mb-8">
              Discover premium Himachali handcrafted products made with love,
              culture, and tradition.
            </p>
            <div className="flex gap-4 justify-center">
              <button className="px-4 py-2 bg-orange-500 hover:bg-orange-600 inline-block  transition rounded-md  font-semibold">
                Buy Now
              </button>
              <button className=" inline-block px-4 py-2 border border-white  hover:bg-white hover:text-black  transition rounded-md  font-semibold                ">
                Explore
              </button>
            </div>
          </div>
        </div>
      </section>
      <WhyTantulika />
      <section className="max-w-[1440px] mx-auto py-10 px-8">

        <h2 className="text-3xl md:text-4xl font-semibold text-black mb-12">Featured Products</h2>

        <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">
         
          
          
          {products.slice(0,4).map((item, index) => (
             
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
      <Custom />
      <AboutCompo />
      <Reveiw />
      <Gallery />
    <Inquiry/>
    </Navbar>
    </>
)}

export default Home
