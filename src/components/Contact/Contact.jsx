import React from 'react'
import Blog1 from '../../assets/about.webp'
import { FaHouse } from "react-icons/fa6";
import { IoIosPhonePortrait } from "react-icons/io";
import { IoIosMail } from "react-icons/io";
const Contact = () => {
    return (
        <section>
            <div className='w-full h-screen bg-cover bg-center' style={{ backgroundImage: `url(${Blog1})` }}>
                <div className='w-full h-screen bg-black/50'>
                    <div className='px-20 py-60 text-zinc-400 md:text-7xl text-3xl uppercase font-extrabold'>
                        <h1>Contact</h1>
                        <p className='absolute  w-18 text-orange-500 border-b-1 border-orange-500 mt-14'></p>
                        <p className=' relative text-lg font-light text-orange-600 ml-25 mt-10'>Home /Contact</p>
                    </div>

                </div>
            </div>

            <div className=' px-20 py-30 '>
                <div className="md:w-full md:flex hidden h-130">
                    <iframe
                        title="New York Map"
                        src="https://www.google.com/maps?q=New+York&output=embed"
                        className="w-full h-full "
                        loading="lazy"
                    ></iframe>
                </div>
                </div>

                   <div className='flex px-20 py-10 gap-x-30'> 
                <div className='flex-3  '>
                    <form className="flex flex-col gap-4">
                        <h1 className='text-4xl font-semibold'>Get in Touch</h1>
                        {/* Textarea: Message box hamesha pehle aur bada hota hai */}
                        <textarea
                            placeholder="Write Comment"
                            className="w-full border border-gray-200 p-4 h-50 focus:outline-none focus:border-gray-400 placeholder:text-gray-400 text-sm"
                        ></textarea>

                        {/* Input Row: Name aur Email ko ek line mein lane ke liye flex use kiya hai */}
                        <div className="flex flex-col md:flex-row gap-4">
                            <input
                                type="text"
                                placeholder="Enter Name"
                                className="flex-1 border border-gray-200 p-3 focus:outline-none focus:border-gray-400 placeholder:text-gray-400 text-sm"
                            />
                            <input
                                type="email"
                                placeholder="Email "
                                className="flex-1 border border-gray-200 p-3 focus:outline-none focus:border-gray-400 placeholder:text-gray-400 text-sm"
                            />
                        </div>

                        {/* Subject/Website Input */}
                        <input
                            type="text"
                            placeholder="Website"
                            className="w-full border border-gray-200 p-3 focus:outline-none focus:border-gray-400 placeholder:text-gray-400 text-sm"
                        />

                        {/* Post Button (Jo screenshot ke theme se match kare) */}
                        <button className="mt-4 bg-transparent border border-[#ff5e14] text-[#ff5e14] hover:bg-[#ff5e14] hover:text-white transition-all duration-300 py-5 px-13 self-start  uppercase tracking-widest">
                            Send 
                        </button>
                    </form>
                </div>

                <div className='flex-1 mt-13 space-y-5'>
                <div>
                    <FaHouse className='text-3xl text-gray-400'/>
                <h1 className='text-lg'>Buttonwood, California.</h1>
                <p className='text-gray-400'>Rosemead, CA 91770</p>
                </div>

                <div>
                    <IoIosPhonePortrait className='text-3xl text-gray-400'/>
                <h1 className='text-lg'>+1 253 565 2365</h1>
                <p className='text-gray-400'>Mon to Fri 9am to 6pm</p>
                </div>

                <div>
                    <IoIosMail  className='text-3xl text-gray-400'/>
                <h1 className='text-lg'>support@colorlib.com</h1>
                <p className='text-gray-400'>Send us your query anytime!</p>
                </div>


                </div>
            </div>
        </section>
    )
}

export default Contact