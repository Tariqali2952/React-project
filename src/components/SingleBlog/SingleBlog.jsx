import React from 'react'
import Blog1 from '../../assets/about.webp'
import Blogimg1 from '../../assets/single_blog_1.webp'
import author1 from '../../assets/author.webp'
import comment1 from '../../assets/comment_1.webp'
import comment2 from '../../assets/comment_2.webp'
import comment3 from '../../assets/comment_3.webp'
import post1 from '../../assets/post_1.webp'
import post2 from '../../assets/post_2.webp'
import post3 from '../../assets/post_3.webp'
import post4 from '../../assets/post_4.webp'
import post5 from '../../assets/post_5.webp'
import post6 from '../../assets/post_6.webp'
import post7 from '../../assets/post_7.webp'
import post8 from '../../assets/post_8.webp'
import post9 from '../../assets/post_9.webp'
import post10 from '../../assets/post_10.webp'
import { CiSearch } from "react-icons/ci";
import { FaUser } from "react-icons/fa";
import { FaRegComments } from "react-icons/fa";
const SingleBlog = () => {
    return (
        <section>
            <div className='w-full h-screen bg-cover bg-center' style={{ backgroundImage: `url(${Blog1})` }}>
                <div className='w-full h-screen bg-black/50'>
                    <div className='px-20 py-60 text-zinc-400 md:text-7xl text-3xl uppercase font-extrabold'>
                        <h1>Single Blog</h1>
                        <p className='absolute  w-18 text-orange-500 border-b-1 border-orange-500 mt-14'></p>
                        <p className=' relative text-lg font-light text-orange-600 ml-25 mt-10'>Home / Single BLOG</p>
                    </div>

                </div>
            </div>

            <div className='flex md:flex-row flex-col'>
                {/* left side  */}
                <div className='relative flex-2 md:px-20 px-3 md:mt-0 mt-30 md:py-20'>
                    {/* Image bahar hai shadow se */}
                    <div>
                        <img src={Blogimg1} alt="" className="w-full" />

                        {/* Is div mein shadow-sm add kiya hai jo image ke neechay ka saara area cover karega */}
                        <div className='bg-white  pb-10 relative'>

                            {/* Date Badge: Ab ye shadow wale div ke andar hai */}


                            <div className='pt-10'>
                                <h1 className='text-2xl font-semibold whi'>Second divided from form fish beast made every of seas all gathered us saying he our</h1>
                                <p className='mt-5 text-gray-600'>That dominion stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven in place seed it second morning saying.</p>
                            </div>

                            <div className='flex justify-start items-center text-center item mt-3 '>
                                <a href="" className='flex gap-2 text-sm text-gray-400  hover:text-orange-600 '>
                                    <FaUser className='mt-1' />
                                    <p className=''>
                                        Travel, Lifestyle</p>
                                </a>
                                <span className='px-5'>|</span>
                                <a href="" className='flex gap-2 text-gray-400  hover:text-orange-600 '>
                                    <FaRegComments className='mt-1' />
                                    <p className=''>
                                        03 Comments</p>
                                </a>
                            </div>
                            <p className='mt-5'>MCSE boot camps have its supporters and its detractors. Some people do not understand why you should have to spend money on boot camp when you can get the MCSE study materials yourself at a fraction of the camp price. However, who has the willpower</p>

                            <p className='py-5'>MCSE boot camps have its supporters and its detractors. Some people do not understand why you should have to spend money on boot camp when you can get the MCSE study materials yourself at a fraction of the camp price. However, who has the willpower to actually sit through a self-imposed MCSE training. who has the willpower to actually</p>
                        </div>

                        <div className='bg-gray-100 w-full py-10 '> {/* Added vertical padding to the dark background */}
                            <div className='bg-white max-w-[630px] border-l-2  border-gray-500 mx-auto p-10'> {/* Centered card with a subtle shadow */}
                                <p className='text-gray-400 leading-relaxed text-start italic -skew-x-10 leading--x-12 '>
                                    MCSE boot camps have its supporters and its detractors. Some people do not
                                    understand why you should have to spend money on boot camp when you can
                                    get the MCSE study materials yourself at a fraction of the camp price.
                                    However, who has the willpower to actually sit through a self-imposed
                                    MCSE training.
                                </p>
                            </div>
                        </div>


                        <div>
                            <p className='mt-5'>MCSE boot camps have its supporters and its detractors. Some people do not understand why you should have to spend money on boot camp when you can get the MCSE study materials yourself at a fraction of the camp price. However, who has the willpower</p>

                            <p className='py-5'>MCSE boot camps have its supporters and its detractors. Some people do not understand why you should have to spend money on boot camp when you can get the MCSE study materials yourself at a fraction of the camp price. However, who has the willpower to actually sit through a self-imposed MCSE training. who has the willpower to actually</p>
                            <div className='border-b-1 border-gray-200 mt-2'></div>
                        </div>


                        <div className='bg-gray-50 w-full py-10 md:mt-10 '> {/* Added vertical padding to the dark background */}
                            <div className='px-5'>
                                <img src={author1} alt="" />
                                <h1 className='text-black font-semibold'>Harvard milan</h1>
                                <p className='mt-2 text-gray-700'>Second divided from form fish beast made. Every of seas all gathered use saying you're, he our dominion twon Second divided from</p>
                            </div>

                        </div>
                        <div className='border-b-1 border-gray-200 md:mt-13'></div>

                        <div className='py-10 text-lg font-semibold'>
                            <p>05 Comments</p>

                        </div>
                        <div className='flex gap-4  '>
                            {/* Left Side: Avatar Image */}
                            <div className=''>
                                <img src={comment1} alt="User" className=' rounded-full' />
                            </div>

                            {/* Right Side: Content Area */}
                            <div className='flex flex-col gap-2 flex-1'>

                                {/* 1. Paragraph pehle (As you requested) */}
                                <p className='text-gray-500 leading-relaxed '>
                                    Multiply sea night grass fourth day sea lesser rule open subdue female fill
                                    which them Blessed, give fill lesser bearing multiply sea night grass fourth
                                    day sea lesser
                                </p>

                                {/* 2. Details niche (Name, Date, Reply) */}
                                <div className='flex justify-between items-center mt-2'>
                                    <div className='flex items-center gap-3'>
                                        <h1 className='font-bold text-gray-800 text-base'>Emilly Blunt</h1>
                                        <span className='text-sm text-gray-400'>December 4, 2017 at 3:12 pm</span>
                                    </div>

                                    <button className='text-sm  uppercase tracking-widest text-gray-400 hover:text-orange-500 transition-colors  px-3 py-1'>
                                        Reply
                                    </button>
                                </div>

                            </div>
                        </div>

                        <div className='flex gap-4 mt-10  '>
                            {/* Left Side: Avatar Image */}
                            <div className=''>
                                <img src={comment2} alt="User" className=' rounded-full' />
                            </div>

                            {/* Right Side: Content Area */}
                            <div className='flex flex-col gap-2 flex-1'>

                                {/* 1. Paragraph pehle (As you requested) */}
                                <p className='text-gray-500 leading-relaxed '>
                                    Multiply sea night grass fourth day sea lesser rule open subdue female fill
                                    which them Blessed, give fill lesser bearing multiply sea night grass fourth
                                    day sea lesser
                                </p>

                                {/* 2. Details niche (Name, Date, Reply) */}
                                <div className='flex justify-between items-center mt-2'>
                                    <div className='flex items-center gap-3'>
                                        <h1 className='font-bold text-gray-800 text-base'>Emilly Blunt</h1>
                                        <span className='text-sm text-gray-400'>December 4, 2017 at 3:12 pm</span>
                                    </div>

                                    <button className='text-sm  uppercase tracking-widest text-gray-400 hover:text-orange-500 transition-colors  px-3 py-1'>
                                        Reply
                                    </button>
                                </div>

                            </div>
                        </div>



                        <div className='flex gap-4 mt-10  '>
                            {/* Left Side: Avatar Image */}
                            <div className=''>
                                <img src={comment3} alt="User" className=' rounded-full' />
                            </div>

                            {/* Right Side: Content Area */}
                            <div className='flex flex-col gap-2 flex-1'>

                                {/* 1. Paragraph pehle (As you requested) */}
                                <p className='text-gray-500 leading-relaxed '>
                                    Multiply sea night grass fourth day sea lesser rule open subdue female fill
                                    which them Blessed, give fill lesser bearing multiply sea night grass fourth
                                    day sea lesser
                                </p>

                                {/* 2. Details niche (Name, Date, Reply) */}
                                <div className='flex justify-between items-center mt-2'>
                                    <div className='flex items-center gap-3'>
                                        <h1 className='font-bold text-gray-800 text-base'>Emilly Blunt</h1>
                                        <span className='text-sm text-gray-400'>December 4, 2017 at 3:12 pm</span>
                                    </div>

                                    <button className='text-sm  uppercase tracking-widest text-gray-400 hover:text-orange-500 transition-colors  px-3 py-1'>
                                        Reply
                                    </button>
                                </div>

                            </div>
                        </div>
                        <div className='border-b-1 border-gray-200 md:mt-13'></div>

                        <div className='py-10'>
                            <h1 className='text-lg font-semibold mb-6 text-gray-800'>Leave a Reply</h1>

                            <form className="flex flex-col gap-4">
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
                                    Send Message
                                </button>
                            </form>
                        </div>

                    </div>

                </div>

                {/* right side  */}
                <div className='flex-1 -ml-2 '>
                    <div className='md:mt-20 mt-10 md:mr-10 md:-ml-10 px-6 py-8 bg-gray-50  border border-gray-100'>
                        <div className='flex flex-col gap-4'>
                            {/* Input and Icon Container */}
                            {/* Input and Icon Container (Separated) */}
                            <div className='flex items-center gap-2'>
                                {/* Input Box: Alag border aur white bg */}
                                <input
                                    type="text"
                                    placeholder="Search Keyword"
                                    className='w-full px-4 py-3 outline-none text-sm text-gray-700 border border-gray-200  bg-white transition-all'
                                />

                                {/* Icon Box: Bilkul alag orange background wala box */}
                                <div className='bg-orange-500 text-white p-3 -ml-2 flex items-center justify-center cursor-pointer border border-orange-500 shadow-sm'>
                                    <CiSearch size={18} />
                                </div>
                            </div>

                            {/* Search Button */}
                            <button className='w-ful text-orange-500 py-5 px-8 uppercase tracking-widest text-sm font-medium  hover:text-white hover:bg-orange-500 border border-orange-500 transition-all duration-300'>
                                Search
                            </button>
                        </div>
                    </div>


                    <div className='md:mt-10 mt-10 md:mr-10 md:-ml-10 px-6 py-8 bg-gray-50  border border-gray-100 '>
                        <h1 className='text-xl font-semibold'>Category</h1>
                        <div className='border-b-1 border-gray-200 mt-5'></div>

                        <h1 className='text-[15] text-zinc-400  mt-10'>Resaurant food(37)</h1>
                        <div className='border-b-1 border-gray-200 mt-4'></div>
                        <h1 className='text-[15] text-zinc-400  mt-2'>Travel news(10)</h1>
                        <div className='border-b-1 border-gray-200 mt-4'></div>
                        <h1 className='text-[15] text-zinc-400  mt-2'>Modern technology(03)</h1>
                        <div className='border-b-1 border-gray-200 mt-4'></div>
                        <h1 className='text-[15] text-zinc-400  mt-2'>Product(11)</h1>
                        <div className='border-b-1 border-gray-200 mt-4'></div>
                        <h1 className='text-[15] text-zinc-400  mt-2'>Inspiration21</h1>
                        <div className='border-b-1 border-gray-200 mt-4'></div>
                        <h1 className='text-[15] text-zinc-400  mt-2'>Health Care (21)09</h1>
                        <div className='border-b-1 border-gray-200 mt-3'></div>

                    </div>

                    <div className='md:mt-10 mt-10 md:mr-10 md:-ml-10 px-6 py-8 bg-gray-50  border border-gray-100 '>
                        <h1 className='text-xl font-semibold'>Recent Post</h1>
                        <div className='border-b-1 border-gray-200 mt-5'></div>

                        <h1 className='mt-10'><img src={post1} alt="" /></h1>
                        <h1 className='text-black ml-5 font-semibold'>From life was you fish...</h1>
                        <p className='ml-5 text-sm text-gray-450'>January 12, 2019</p>
                        <h1 className='mt-10'><img src={post2} alt="" /></h1>
                        <h1 className='text-black ml-5 font-semibold'>From life was you fish...</h1>
                        <p className='ml-5 text-sm text-gray-450'>January 12, 2019</p>
                        <h1 className='mt-10'><img src={post3} alt="" /></h1>
                        <h1 className='text-black ml-5 font-semibold'>From life was you fish...</h1>
                        <p className='ml-5 text-sm text-gray-450'>January 12, 2019</p>
                        <h1 className='mt-10'><img src={post4} alt="" /></h1>
                        <h1 className='text-black ml-5 font-semibold'>From life was you fish...</h1>
                        <p className='ml-5 text-sm text-gray-450'>January 12, 2019</p>


                    </div>





                    <div className='md:mt-10 mt-10 md:mr-10 md:-ml-10 px-6 py-8 bg-gray-50 border border-gray-100'>
                        <h1 className='text-xl font-semibold'>Tag Clouds</h1>
                        <div className='border-b border-gray-200 mt-5'></div>

                        {/* flex-wrap tags ko wrap karega aur gap-2 buttons ke darmiyan space manage karega */}
                        <div className='flex flex-wrap gap-2 mt-6'>
                            <button className='px-4 bg-white py-1 text-sm border border-gray-200 text-gray-400 hover:bg-orange-500 hover:text-white cursor-pointer transition duration-300 w-auto'>
                                project
                            </button>
                            <button className='px-4 bg-white py-1 text-sm border border-gray-200 text-gray-400 hover:bg-orange-500 hover:text-white cursor-pointer transition duration-300 w-auto'>
                                love
                            </button>
                            <button className='px-4 bg-white py-1 text-sm border border-gray-200 text-gray-400 hover:bg-orange-500 hover:text-white cursor-pointer transition duration-300 w-auto'>
                                technology
                            </button>
                            <button className='px-4 bg-white py-1 text-sm border border-gray-200 text-gray-400 hover:bg-orange-500 hover:text-white cursor-pointer transition duration-300 w-auto'>
                                travel
                            </button>
                            <button className='px-4 bg-white py-1 text-sm border border-gray-200 text-gray-400 hover:bg-orange-500 hover:text-white cursor-pointer transition duration-300 w-auto'>
                                resturent
                            </button>
                            <button className='px-4 bg-white py-1 text-sm border border-gray-200 text-gray-400 hover:bg-orange-500 hover:text-white cursor-pointer transition duration-300 w-auto'>
                                lifestyle
                            </button>
                            <button className='px-4 bg-white py-1 text-sm border border-gray-200 text-gray-400 hover:bg-orange-500 hover:text-white cursor-pointer transition duration-300 w-auto'>
                                design
                            </button>
                            <button className='px-4 bg-white py-1 text-sm border border-gray-200 text-gray-400 hover:bg-orange-500 hover:text-white cursor-pointer transition duration-300 w-auto'>
                                illustration
                            </button>
                        </div>
                    </div>

                    <div className='md:mt-10 mt-10 md:mr-10 md:-ml-10 px-6 py-8 bg-gray-50 border border-gray-100'>
                        <h1 className='text-xl font-semibold'>Instagram Feeds</h1>
                        <div className='border-b border-gray-200 mt-5'></div>

                        {/* flex-wrap tags ko wrap karega aur gap-2 buttons ke darmiyan space manage karega */}
                        <div className='flex flex-wrap gap-2 mt-6'>
                            <img src={post5} alt="" />
                            <img src={post6} alt="" />
                            <img src={post7} alt="" />
                            <img src={post8} alt="" />
                            <img src={post9} alt="" />
                            <img src={post10} alt="" />

                        </div>
                    </div>



                    <div className='md:mt-10 mt-10 md:mr-10 md:-ml-10 px-6 py-8 bg-gray-50 border border-gray-100'>
                        <h1 className='text-xl font-semibold'>Newsletter</h1>
                        <div className='border-b border-gray-200 mt-5'></div>

                        {/* flex-wrap tags ko wrap karega aur gap-2 buttons ke darmiyan space manage karega */}
                        <div className='flex flex-wrap gap-2 mt-6'>
                            <div className='flex flex-col gap-4'>
                                {/* Input and Icon Container */}
                                {/* Input and Icon Container (Separated) */}
                                <div className='flex items-center gap-2'>
                                    {/* Input Box: Alag border aur white bg */}
                                    <input
                                        type="text"
                                        placeholder="Enter email"
                                        className='md:w-[350px] w-full px-4 py-3 outline-none text-sm text-gray-700 border border-gray-200  bg-white transition-all'
                                    />

                                    {/* Icon Box: Bilkul alag orange background wala box */}

                                </div>

                                {/* Search Button */}
                                <button className='w-ful text-orange-500 py-5 px-8 uppercase tracking-widest text-sm font-medium bg-white hover:text-white hover:bg-orange-500 border border-orange-500 transition-all duration-300 tracking-widest -mt-4'>
                                    SUBSCRIBE
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            </div>

        </section>
    )
}

export default SingleBlog