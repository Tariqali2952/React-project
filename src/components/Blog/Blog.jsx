import React from 'react'
import Blog1 from '../../assets/about.webp'
import Blogimg1 from '../../assets/single_blog_1.webp'
import Blogimg2 from '../../assets/single_blog_2.webp'
import Blogimg3 from '../../assets/single_blog_3.webp'
import Blogimg4 from '../../assets/single_blog_4.webp'
import Blogimg5 from '../../assets/single_blog_5.webp'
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
const Blog = () => {
    return (
        <section>
            <div className='w-full h-screen bg-cover bg-center' style={{ backgroundImage: `url(${Blog1})` }}>
                <div className='w-full h-screen bg-black/50'>
                    <div className='px-20 py-60 text-zinc-400 md:text-7xl text-3xl uppercase font-extrabold'>
                        <h1>Blog</h1>
                        <p className='absolute  w-18 text-orange-500 border-b-1 border-orange-500 mt-14'></p>
                        <p className=' relative text-lg font-light text-orange-600 ml-25 mt-10'>Home / BLOG</p>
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
                        <div className='bg-white shadow-sm pb-10 relative'>

                            {/* Date Badge: Ab ye shadow wale div ke andar hai */}
                            <div className='absolute ml-10 -mt-10 h-20 w-20 text-white bg-orange-500 flex flex-col rounded-sm justify-center items-center text-center'>
                                <h1 className='text-3xl font-bold'>15</h1>
                                <h1>Jan</h1>
                            </div>

                            <div className='pt-20 px-10'>
                                <h1 className='text-2xl font-semibold'>Google inks pact for new 35-storey office</h1>
                                <p className='mt-5 text-gray-600'>That dominion stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven in place seed it second morning saying.</p>
                            </div>

                            <div className='flex justify-start items-center text-center item mt-10 px-10'>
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
                        </div>
                    </div>




                    <div>
                        <img src={Blogimg2} alt="" className="w-full" />

                        {/* Is div mein shadow-sm add kiya hai jo image ke neechay ka saara area cover karega */}
                        <div className='bg-white shadow-sm pb-10 relative'>

                            {/* Date Badge: Ab ye shadow wale div ke andar hai */}
                            <div className='absolute ml-10 -mt-10 h-20 w-20 text-white bg-orange-500 flex flex-col rounded-sm justify-center items-center text-center'>
                                <h1 className='text-3xl font-bold'>15</h1>
                                <h1>Jan</h1>
                            </div>

                            <div className='pt-20 px-10'>
                                <h1 className='text-2xl font-semibold'>Google inks pact for new 35-storey office</h1>
                                <p className='mt-5 text-gray-600'>That dominion stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven in place seed it second morning saying.</p>
                            </div>

                            <div className='flex justify-start items-center text-center item mt-10 px-10'>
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
                        </div>
                    </div>



                    <div>
                        <img src={Blogimg3} alt="" className="w-full" />

                        {/* Is div mein shadow-sm add kiya hai jo image ke neechay ka saara area cover karega */}
                        <div className='bg-white shadow-sm pb-10 relative'>

                            {/* Date Badge: Ab ye shadow wale div ke andar hai */}
                            <div className='absolute ml-10 -mt-10 h-20 w-20 text-white bg-orange-500 flex flex-col rounded-sm justify-center items-center text-center'>
                                <h1 className='text-3xl font-bold'>15</h1>
                                <h1>Jan</h1>
                            </div>

                            <div className='pt-20 px-10'>
                                <h1 className='text-2xl font-semibold'>Google inks pact for new 35-storey office</h1>
                                <p className='mt-5 text-gray-600'>That dominion stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven in place seed it second morning saying.</p>
                            </div>

                            <div className='flex justify-start items-center text-center item mt-10 px-10'>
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
                        </div>
                    </div>



                    <div>
                        <img src={Blogimg4} alt="" className="w-full" />

                        {/* Is div mein shadow-sm add kiya hai jo image ke neechay ka saara area cover karega */}
                        <div className='bg-white shadow-sm pb-10 relative'>

                            {/* Date Badge: Ab ye shadow wale div ke andar hai */}
                            <div className='absolute ml-10 -mt-10 h-20 w-20 text-white bg-orange-500 flex flex-col rounded-sm justify-center items-center text-center'>
                                <h1 className='text-3xl font-bold'>15</h1>
                                <h1>Jan</h1>
                            </div>

                            <div className='pt-20 px-10'>
                                <h1 className='text-2xl font-semibold'>Google inks pact for new 35-storey office</h1>
                                <p className='mt-5 text-gray-600'>That dominion stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven in place seed it second morning saying.</p>
                            </div>

                            <div className='flex justify-start items-center text-center item mt-10 px-10'>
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
                        </div>
                    </div>




                    <div>
                        <img src={Blogimg5} alt="" className="w-full" />

                        {/* Is div mein shadow-sm add kiya hai jo image ke neechay ka saara area cover karega */}
                        <div className='bg-white shadow-sm pb-10 relative'>

                            {/* Date Badge: Ab ye shadow wale div ke andar hai */}
                            <div className='absolute ml-10 -mt-10 h-20 w-20 text-white bg-orange-500 flex flex-col rounded-sm justify-center items-center text-center'>
                                <h1 className='text-3xl font-bold'>15</h1>
                                <h1>Jan</h1>
                            </div>

                            <div className='pt-20 px-10'>
                                <h1 className='text-2xl font-semibold'>Google inks pact for new 35-storey office</h1>
                                <p className='mt-5 text-gray-600'>That dominion stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven in place seed it second morning saying.</p>
                            </div>

                            <div className='flex justify-start items-center text-center item mt-10 px-10'>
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
                            <img src={post5}  alt="" />
                            <img src={post6}  alt="" />
                            <img src={post7}  alt="" />
                            <img src={post8}  alt="" />
                            <img src={post9}  alt="" />
                            <img src={post10}  alt="" />
                            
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

export default Blog