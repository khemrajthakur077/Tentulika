import React from 'react'
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { MdAccessTime } from "react-icons/md";
const Inquiry = () => {
  return (
    <> 
     <section class="bg-[#2b1d1d] py-16 px-4 md:px-20" id="contact">
        <div class="max-w-[1440px] mx-auto grid md:grid-cols-2 gap-10 items-center">


          <div class="text-white">
            <h2 class="text-3xl md:text-4xl font-bold mb-4">
              Contact Us for Custom Orders
            </h2>
            <p class="text-gray-300 mb-6">
              Have a custom crochet or hand embroidery requirement?
              Share your idea with us and we’ll craft it with love and tradition.
            </p>

           <div className="space-y-4 text-gray-300">

  <p className="flex items-center gap-3">
    <FaMapMarkerAlt className="text-[#caa26a]" />
    <span>
      <span className="font-semibold text-white">Location:</span> Shimla, Himachal Pradesh, India
    </span>
  </p>

  <p className="flex items-center gap-3">
    <FaPhoneAlt className="text-[#caa26a]" />
    <span>
      <span className="font-semibold text-white">Phone:</span> +91 9876543210
    </span>
  </p>

  <p className="flex items-center gap-3">
    <FaEnvelope className="text-[#caa26a]" />
    <span>
      <span className="font-semibold text-white">Email:</span> info@tantulika.com
    </span>
  </p>

  <p className="flex items-center gap-3">
    <MdAccessTime className="text-[#caa26a]" />
    <span>
      <span className="font-semibold text-white">Working Hours:</span> Mon – Fri, 10 AM – 4 PM
    </span>
  </p>

</div>

          </div>


          <div class="bg-white rounded-2xl p-8 shadow-lg">
            <h3 class="text-2xl font-semibold mb-6 text-[#2b1d1d]">
              Send Inquiry
            </h3>

            <form class="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                class="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#8b5a2b]"
              />

              <input
                type="email"
                placeholder="Your Email"
                class="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#8b5a2b]"
              />

              <input
                type="text"
                placeholder="Product / Custom Design"
                class="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#8b5a2b]"
              />

              <textarea
                rows="4"
                placeholder="Describe your requirement..."
                class="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#8b5a2b]"
              ></textarea>

              <button
                type="submit"
                class="w-full bg-[#8b5a2b] text-white py-3 rounded-lg font-semibold hover:bg-[#6f451f] transition"
              >
                Submit Inquiry
              </button>
            </form>
          </div>

        </div>
      </section>

      </>
  )
}

export default Inquiry