import React from 'react'

const AboutCompo = () => {
  return (
    <>
      <section className="bg-white py-20 px-4 md:px-12">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* LEFT IMAGE */}
          <div>
            <img
              src="/about.png"
              alt="About Tantulika Embroidery"
              className="rounded-3xl shadow-lg w-full h-[420px] object-cover"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div>
            <h2 className="text-4xl md:text-5xl font-semibold text-[#3b2f2f] mb-6">
              About Tantulika
            </h2>

            <p className="text-lg text-[#5a4a42] leading-relaxed mb-4">
              Tantulika is a handcrafted embroidery brand born out of love for
              traditional needlework and modern design.
            </p>

            <p className="text-lg text-[#5a4a42] leading-relaxed mb-6">
              Every piece is carefully hand-embroidered using premium threads,
              blending cross-stitch artistry with timeless craftsmanship.
            </p>

            <p className="text-lg text-[#5a4a42] leading-relaxed">
              From personalized names to custom designs, we create embroidery that
              holds meaning, emotion, and beauty — stitched just for you.
            </p>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center mt-5">

              <div>
                <span class="block text-3xl font-bold text-yellow-500">5+</span>
                <p class="text-gray-500 leading-tight">
                  Years <br /> Experience
                </p>
              </div>

              <div>
                <span class="block text-3xl font-bold text-yellow-500">200+</span>
                <p class="text-gray-500 leading-tight">
                  Happy <br /> Customer
                </p>
              </div>

              <div>
                <span class="block text-3xl font-bold text-yellow-500">10+</span>
                <p class="text-gray-500 leading-tight">
                  Choice <br /> of Services
                </p>
              </div>

              <div>
                <span class="block text-3xl font-bold text-yellow-500">10+</span>
                <p class="text-gray-500 leading-tight">
                  Professional <br /> Guides
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>
      </>
  )
}

export default AboutCompo