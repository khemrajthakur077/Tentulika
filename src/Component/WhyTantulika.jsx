import React from 'react'
import { FaLeaf, FaTruck, FaHandsHelping } from "react-icons/fa"
import { MdDesignServices } from "react-icons/md"

const WhyTantulika = () => {
  const features = [
    {
      text: "100% Handmade",
      icon: <FaHandsHelping className="text-3xl text-orange-500" />,
    },
    {
      text: "Custom Designs",
      icon: <MdDesignServices className="text-3xl text-purple-500" />,
    },
    {
      text: "Eco-Friendly",
      icon: <FaLeaf className="text-3xl text-green-600" />,
    },
    {
      text: "Pan-India Delivery",
      icon: <FaTruck className="text-3xl text-blue-500" />,
    },
  ]

  return (
    <section className="bg-[#f6efe9] py-16 px-4">
      <h2 className="text-center text-3xl md:text-4xl font-semibold text-black mb-12">
        Why Choose Tantulika
      </h2>

      <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition text-center"
          >
            <div className="flex justify-center mb-4">
              {feature.icon}
            </div>
            <h3 className="text-lg font-medium">
              {feature.text}
            </h3>
          </div>
        ))}
      </div>
    </section>
  )
}

export default WhyTantulika
