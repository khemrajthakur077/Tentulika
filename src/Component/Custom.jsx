import React from 'react'
import { FaHandHoldingHeart, FaMagic, FaGift, FaLeaf } from "react-icons/fa";

const Custom = () => {
  return (
    <>
      <section className="relative bg-[#f6efe9] py-20 px-4 md:px-12">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
 
          <div>
            <h2 className="text-4xl md:text-5xl font-semibold text-[#3b2f2f] leading-tight">
              Create Your <br/> Custom Embroidery
            </h2>

            <p className="mt-6 text-lg text-[#5a4a42]">
              Have a name, quote, or design in mind?
              Share your idea with us and we’ll transform it into a beautifully hand-stitched embroidery piece.
            </p>

            <ul className="mt-6 space-y-3 text-[#5a4a42]">
              <li className="flex items-center gap-3">
                <FaHandHoldingHeart className="text-lg text-orange-500" />
                <span>100% Handmade & Made-to-Order</span>
              </li>

              <li className="flex items-center gap-3">
                <FaMagic className="text-lg text-pink-500" />
                <span>Personalized Names, Quotes & Patterns</span>
              </li>

              <li className="flex items-center gap-3">
                <FaGift className="text-lg text-yellow-500" />
                <span>Perfect for Gifts & Home Décor</span>
              </li>

              <li className="flex items-center gap-3">
                <FaLeaf className="text-lg text-green-600" />
                <span>Premium Threads & Fabric</span>
              </li>
            </ul>


            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#"
                className="bg-[#3b2f2f] text-white px-6 py-2 rounded-md text-lg hover:bg-[#2a1f1f] transition"
              >
                Request Custom Order
              </a>

              <a
                href="#"
                className="border-2 border-[#3b2f2f] text-[#3b2f2f] px-6 py-2 rounded-md text-lg hover:bg-[#3b2f2f] hover:text-white transition"
              >
                View Examples
              </a>
            </div>
          </div>
 
          <div className="relative">
            <img
              src="/raj.png"
              alt="Custom Hand Embroidery"
              className="rounded-3xl shadow-lg object-cover w-full h-[420px]"
            />

            <div className="absolute -bottom-6 -left-6 bg-white px-6 py-4 rounded-2xl shadow-md">
              <p className="text-sm font-medium text-[#3b2f2f]">
                Handcrafted with Love
              </p>
            </div>
          </div>

        </div>
      </section>
    </>
  )
}

export default Custom