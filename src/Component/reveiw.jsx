import React from 'react'

const Reveiw = () => {
  return (
    <>
      <section class="bg-[#f6efe9] py-16 px-4 md:px-20">
        <div class="max-w-[1440px] mx-auto text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-[#3b2f2f] mb-4">
            What Our Customers Say
          </h2>
          <p class="text-gray-600 max-w-2xl mx-auto">
            Hear from our happy customers who love our handcrafted embroidery and custom designs.
          </p>
        </div>
        <div class=" max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

          <div class="bg-white rounded-2xl p-6 shadow-md text-center">
            <img
              src="/tant4.png"
              alt="Customer Neha"
              class="w-20 h-20 mx-auto rounded-full mb-4 object-cover"
            />
            <h4 class="font-semibold text-[#3b2f2f]">– Neha Sharma</h4>
            <p class="text-gray-700 mb-4">
              "Absolutely loved my custom embroidery! The details are perfect and it arrived quickly. Highly recommended!"
            </p>
          </div>
          <div class="bg-white rounded-2xl p-6 shadow-md text-center">
            <img
              src="/raja.jpeg"
              alt="Customer Raj"
              class="w-20 h-20 mx-auto rounded-full mb-4 object-cover"
            />
            <h4 class="font-semibold text-[#3b2f2f]">– Raj Kumar</h4>
            <p class="text-gray-700 mb-4">
              "Beautiful cross-stitch frame for my home. The craftsmanship is amazing and it looks exactly like I imagined."
            </p>
          </div>
          <div class="bg-white rounded-2xl p-6 shadow-md text-center">
            <img
              src="/tant6.png"
              alt="Customer Anjali"
              class="w-20 h-20 mx-auto rounded-full mb-4 object-cover"
            />
            <h4 class="font-semibold text-[#3b2f2f]">– Anjali Kapoor</h4>
            <p class="text-gray-700 mb-4">
              "Tantulika turned my idea into a stunning embroidery piece. The quality and attention to detail are top-notch."
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

export default Reveiw