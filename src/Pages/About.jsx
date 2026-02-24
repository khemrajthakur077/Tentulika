import { useState } from 'react'
import AboutCompo from '../Component/AboutCompo'
import Inquiry from '../Component/Inquiry';
import WhyTantulika from '../Component/WhyTantulika';
import Gallery from '../Component/Gallery';
import Navbar from '../Component/Navbar';
const About = () => {
  const [showInquiry, setShowInquiry] = useState(false);

  return (
    <>
      <Navbar> 
        <section className="bg-[#f6efe9] text-[#3b2f2f]">

          <div className="py-20 px-4 md:px-20 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About Tantulika
            </h1>
            <p className="max-w-3xl mx-auto text-gray-700 text-lg">
              Tantulika is a handcrafted art brand where traditional embroidery, crochet art, and custom designs
              are created with love, patience, and attention to detail. Each piece reflects skilled
              craftsmanship, cultural heritage, and a deep passion for turning simple threads into
              meaningful art. Our work is not just handmade, but thoughtfully designed to tell a story
              and create an emotional connection.
            </p>
          </div>

          <AboutCompo />

          <div className="py-16 px-4 md:px-20">
            <h2 className="text-3xl font-semibold text-center mb-10">
              What We Create
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                "Custom Hand Embroidery",
                "Crochet Art & Designs",
                "Personalized Name Hoops",
                "Home Décor Embroidery",
                "Custom Clothing Work",
                "Handmade Gift Items",
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition"
                >
                  <h3 className="font-medium text-lg">{item}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>
        <WhyTantulika />

        <div className="py-16 px-4 md:px-20 bg-white">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
            <div>
              <h3 className="text-2xl font-semibold mb-3">Our Mission</h3>
              <p className="text-gray-600">
                Our mission is to preserve the beauty of Indian handcrafted art and keep
                traditional embroidery and crochet techniques alive. We aim to support
                artisans by giving them respect, recognition, and a sustainable platform
                where their skills are valued and celebrated.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-3">Our Vision</h3>
              <p className="text-gray-600">
                Our vision is to bring meaningful handcrafted art into every home — art
                that is not only visually beautiful but also emotionally connected.
                Through Tantulika, we aspire to create a bridge between creativity,
                culture, and heartfelt stories.
              </p>
            </div>
          </div>
        </div>
        
        <Gallery />

        <div className="py-20 px-4 md:px-20 bg-[#3b2f2f] text-white text-center">
          <h2 className="text-3xl font-semibold mb-4">
            Let’s Create Something Special
          </h2>
          <p className="max-w-2xl mx-auto mb-6 text-white/80">
            Agar aapke paas koi idea hai — naam, design ya koi special memory —
            hum use dhagon mein utaar denge.
          </p>
          <button
            onClick={() => setShowInquiry(true)}
            className="bg-white text-[#3b2f2f] px-6 py-3 rounded-lg font-medium hover:bg-gray-200 transition">
            Contact for Custom Order
          </button>
          {showInquiry && <Inquiry onClose={() => setShowInquiry(false)} />}
        </div>

      </Navbar>
      
    </>
  )
}

export default About