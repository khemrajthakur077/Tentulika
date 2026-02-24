import React from 'react'

const Gallery = () => {
  return (
    <>
    <section class="bg-[#fff8f0]  py-16 px-4 md:px-20">
        <div class=" max-w-[1440px] mx-auto text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-[#3b2f2f] mb-4">
            Our Gallery
          </h2>
          <p class="text-gray-600 max-w-2xl mx-auto">
            Explore our handcrafted embroidery and custom cross-stitch creations.
          </p>
         </div>


         <div class= " max-w-[1440px] mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">

           <div class="overflow-hidden rounded-2xl shadow-lg">
            <img src="  /tantulika2.jpg" alt="Gallery Image 1" class="w-full h-48 object-cover hover:scale-105 transition-transform duration-300" />
          </div>

          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img src="/tantulika3.jfif" alt="Gallery Image 2" class="w-full h-48 object-cover hover:scale-105 transition-transform duration-300" />
          </div>
 
          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img src="/tant3.png" alt="Gallery Image 3" class="w-full h-48 object-cover hover:scale-105 transition-transform duration-300" />
          </div>

          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img src="/tant4.png" alt="Gallery Image 4" class="w-full h-48 object-cover hover:scale-105 transition-transform duration-300" />
          </div>

          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img src="/tant5.png" alt="Gallery Image 5" class="w-full h-48 object-cover hover:scale-105 transition-transform duration-300" />
          </div>

          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img src="/tant6.png" alt="Gallery Image 6" class="w-full h-48 object-cover hover:scale-105 transition-transform duration-300" />
          </div>

          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img src="/tant7.png" alt="Gallery Image 7" class="w-full h-48 object-cover hover:scale-105 transition-transform duration-300" />
          </div>

          <div class="overflow-hidden rounded-2xl shadow-lg">
            <img src="/tant8.png" alt="Gallery Image 8" class="w-full h-48 object-cover hover:scale-105 transition-transform duration-300" />
          </div>

        </div>
      </section>
     </>
  )
}

export default Gallery 