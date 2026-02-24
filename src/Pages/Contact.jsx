import React from 'react'
 import Navbar from '../Component/Navbar'
import Inquiry from '../Component/Inquiry'
import Custom from '../Component/Custom'
const Contact = () => {
    return (
        <>
            <Navbar>
                <section className="bg-[#f6efe9] text-[#3b2f2f]">

                    <div className="py-20 px-4 md:px-20 text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            Contact Tantulika
                        </h1>
                        <p className="max-w-3xl mx-auto text-gray-700 text-lg">
                            Have a custom embroidery or crochet idea in mind?
                            Share your thoughts with us and let’s create something meaningful,
                            handmade with love and care.
                        </p>
                    </div>
                </section>
                <Custom />
                <Inquiry />
                <div class="w-full max-w-6xl mx-auto my-10 rounded-2xl overflow-hidden shadow-lg">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d54674.09399229095!2d77.1178212537788!3d31.078286364045493!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390578e3e35d6e67%3A0x1f7e7ff6ff9f54b7!2sShimla%2C%20Himachal%20Pradesh!5e0!3m2!1sen!2sin!4v1769766043027!5m2!1sen!2sin"
                        class="w-full h-[300px] sm:h-[350px] md:h-[400px]   border-0"
                        allowfullscreen=""
                        loading="lazy"
                        referrerpolicy="no-referrer-when-downgrade"
                    >

                    </iframe>
                </div>

           </Navbar>
        </>
    )
}

export default Contact