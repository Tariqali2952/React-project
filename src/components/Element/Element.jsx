import React from 'react'
import Blog1 from '../../assets/about.webp'
import d from '../../assets/d.webp'
import element1 from '../../assets/g1.jpg'
import element2 from '../../assets/g2.jpg'
import element3 from '../../assets/g3.jpg'
import element4 from '../../assets/g4.jpg'
import element5 from '../../assets/g5.jpg'
import element6 from '../../assets/g6.jpg'
import element7 from '../../assets/g7.jpg'
import element8 from '../../assets/g8.jpg'
const Element = () => {
    return (
        <section>
            <div className='w-full h-screen bg-cover bg-center' style={{ backgroundImage: `url(${Blog1})` }}>
                <div className='w-full h-screen bg-black/50'>
                    <div className='px-20 py-60 text-zinc-400 md:text-7xl text-3xl uppercase font-extrabold'>
                        <h1>Our Element</h1>
                        <p className='absolute  w-18 text-orange-500 border-b-1 border-orange-500 mt-14'></p>
                        <p className=' relative text-lg font-light text-orange-600 ml-25 mt-10'>Home / Element</p>
                    </div>

                </div>
            </div>

            <div className='md:px-20 px-3 md:py-20'>
                <div className=''>
                    <h1 className='text-2xl text-black font-semibold py-10'>Text Sample</h1>
                    <p>Every avid independent filmmaker has <span className='font-extrabold text-blue-800'>Bold</span> about making that Italic interest documentary, or short film to show off their creative prowess. Many have great ideas and want to "wow" theSuperscript scene, or video renters with their big project. But once you have theSubscript "in the can" (no easy feat), how do you move from a <span className='line-through text-blue-800'>Strick</span> through of master DVDs with the <span className='underline text-blue-800'>"Underline"</span> marked hand-written title inside a secondhand CD case, to a pile of cardboard boxes full of shiny new, retail-ready DVDs, with UPC barcodes and polywrap sitting on your doorstep? You need to create eye-popping artwork and have your project replicated. Using a reputable full service DVD Replication company like PacificDisc, Inc. to partner with is certainly a helpful option to ensure a professional end result, but to help with your DVD replication project, here are 4 easy steps to follow for good DVD replication results:</p>
                </div>

                <div className='border-b-1 border-gray-100 md:mt-20'>

                </div>
                <div>
                    <h1 className='text-2xl text-black font-semibold py-10'>Sample Button</h1>
                    <div className='flex md:flex-row flex-col space-x-5'>
                        <button className=' px-5 py-2 text-sm bg-gray-100 border-gray-300'>Default</button>
                        <button className=' px-5 py-2 text-sm bg-blue-700 text-white
                      hover:bg-transparent hover:text-blue-700 border-1 border-gray-300 transition duration-300'>Primary</button>
                        <button className=' px-5 py-2 text-sm bg-blue-300 text-white
                      hover:bg-transparent hover:text-blue-400 border-1 border-gray-300 transition duration-300'>Sucess</button>
                        <button className=' px-5 py-2 text-sm bg-blue-500 text-white
                      hover:bg-transparent hover:text-blue-700 border-1 border-gray-300 transition duration-300'>Info</button>
                        <button className=' px-5 py-2 text-sm bg-yellow-300 text-white
                      hover:bg-transparent hover:text-yellow-300 border-1 border-yellow-300 transition duration-300'>Warning</button>
                        <button className=' px-5 py-2 text-sm bg-red-500 text-white
                      hover:bg-transparent hover:text-red-500 border-1 border-red-500 transition duration-300'>Danger</button>
                        <button className=' px-5 py-2 text-sm bg-gray-100 text-gray-800
                      hover:bg-transparent cursor-pointer  transition duration-300 underline'>Link</button>
                        <button
                            disabled
                            className='px-5 py-2 text-sm bg-blue-300 text-white border border-transparent transition duration-300  disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed disabled:border-gray-100 disabled:hover:text-white '>Success
                        </button>
                    </div>
                </div>


                <div>
                    <h1 className='text-2xl text-black font-semibold py-5'></h1>
                    <div className='flex md:flex-row flex-col space-x-5'>
                        <button className=' px-5 py-2 text-sm bg-gray-100 border-gray-300'>Default</button>
                        <button className=' px-5 py-2 text-sm bg-white hover:text-white
                      hover:bg-blue-700 text-blue-700 border-1 border-gray-300 transition duration-300'>Primary</button>
                        <button className=' px-5 py-2 text-sm bg-white text-blue-400
                      hover:bg-blue-400 hover:text-white border-1 border-gray-300 transition duration-300'>Sucess</button>
                        <button className=' px-5 py-2 text-sm bg-white text-blue-500
                      hover:bg-blue-500 hover:text-white border-1 border-gray-300 transition duration-300'>Info</button>
                        <button className=' px-5 py-2 text-sm bg-white text-yellow-300
                      hover:bg-yellow-300 hover:text-white border-1 border-yellow-300 transition duration-300'>Warning</button>
                        <button className=' px-5 py-2 text-sm bg-white text-red-500
                      hover:bg-red-500 hover:text-white border-1 border-red-500 transition duration-300'>Danger</button>
                        <button className=' px-5 py-2 text-sm bg-gray-100 text-gray-800
                      hover:bg-transparent cursor-pointer  transition duration-300 underline'>Link</button>
                        <button
                            disabled
                            className='px-5 py-2 text-sm bg-blue-300 text-white border border-transparent transition duration-300  disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed disabled:border-gray-100 disabled:hover:text-white '>Success
                        </button>
                    </div>
                </div>

                <div>
                    <h1 className='text-2xl text-black font-semibold py-10'></h1>
                    <div className='flex md:flex-row flex-col space-x-5'>
                        <button className=' px-5 py-2 text-sm bg-gray-100 border-gray-300'>Default</button>
                        <button className=' px-5 py-2 text-sm bg-blue-700 text-white
                      hover:bg-transparent hover:text-blue-700 border-1 border-gray-300 transition duration-300'>Primary</button>
                        <button className=' px-5 py-2 text-sm bg-blue-300 text-white
                      hover:bg-transparent hover:text-blue-400 border-1 border-gray-300 transition duration-300'>Sucess</button>
                        <button className=' px-5 py-2 text-sm bg-blue-500 text-white
                      hover:bg-transparent hover:text-blue-700 border-1 border-gray-300 transition duration-300'>Info</button>
                        <button className=' px-5 py-2 text-sm bg-yellow-300 text-white
                      hover:bg-transparent hover:text-yellow-300 border-1 border-yellow-300 transition duration-300'>Warning</button>
                        <button className=' px-5 py-2 text-sm bg-red-500 text-white
                      hover:bg-transparent hover:text-red-500 border-1 border-red-500 transition duration-300'>Danger</button>
                        <button className=' px-5 py-2 text-sm bg-gray-100 text-gray-800
                      hover:bg-transparent cursor-pointer  transition duration-300 underline'>Link</button>
                        <button
                            disabled
                            className='px-5 py-2 text-sm bg-blue-300 text-white border border-transparent transition duration-300  disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed disabled:border-gray-100 disabled:hover:text-white '>Success
                        </button>
                    </div>
                </div>


                <div>
                    <h1 className='text-2xl text-black font-semibold py-5'></h1>
                    <div className='flex md:flex-row flex-col space-x-5'>
                        <button className=' px-5 py-2 text-sm bg-gray-100 border-gray-300'>Default</button>
                        <button className=' px-5 py-2 text-sm bg-white hover:text-white
                      hover:bg-blue-700 text-blue-700 border-1 border-gray-300 transition duration-300'>Primary</button>
                        <button className=' px-5 py-2 text-sm bg-white text-blue-400
                      hover:bg-blue-400 hover:text-white border-1 border-gray-300 transition duration-300'>Sucess</button>
                        <button className=' px-5 py-2 text-sm bg-white text-blue-500
                      hover:bg-blue-500 hover:text-white border-1 border-gray-300 transition duration-300'>Info</button>
                        <button className=' px-5 py-2 text-sm bg-white text-yellow-300
                      hover:bg-yellow-300 hover:text-white border-1 border-yellow-300 transition duration-300'>Warning</button>
                        <button className=' px-5 py-2 text-sm bg-white text-red-500
                      hover:bg-red-500 hover:text-white border-1 border-red-500 transition duration-300'>Danger</button>
                        <button className=' px-5 py-2 text-sm bg-gray-100 text-gray-800
                      hover:bg-transparent cursor-pointer  transition duration-300 underline'>Link</button>
                        <button
                            disabled
                            className='px-5 py-2 text-sm bg-blue-300 text-white border border-transparent transition duration-300  disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed disabled:border-gray-100 disabled:hover:text-white '>Success
                        </button>
                    </div>
                </div>


                <div>
                    <h1 className='text-2xl text-black font-semibold py-10'></h1>
                    <div className='flex md:flex-row flex-col space-x-5'>
                        <button className=' px-5 py-2 text-sm bg-gray-100 border-gray-300 rounded-2xl'>Default</button>
                        <button className=' px-5 py-2 text-sm bg-blue-700 text-white
                      hover:bg-transparent hover:text-blue-700 border-1 border-gray-300 transition duration-300 rounded-2xl'>Primary</button>
                        <button className=' px-5 py-2 text-sm bg-blue-300 text-white
                      hover:bg-transparent hover:text-blue-400 border-1 border-gray-300 transition duration-300 rounded-2xl'>Sucess</button>
                        <button className=' px-5 py-2 text-sm bg-blue-500 text-white
                      hover:bg-transparent hover:text-blue-700 border-1 border-gray-300 transition duration-300 rounded-2xl'>Info</button>
                        <button className=' px-5 py-2 text-sm bg-yellow-300 text-white
                      hover:bg-transparent hover:text-yellow-300 border-1 border-yellow-300 transition duration-300 rounded-2xl'>Warning</button>
                        <button className=' px-5 py-2 text-sm bg-red-500 text-white
                      hover:bg-transparent hover:text-red-500 border-1 border-red-500 transition duration-300 rounded-2xl'>Danger</button>
                        <button className=' px-5 py-2 text-sm bg-gray-100 text-gray-800
                      hover:bg-transparent cursor-pointer  transition duration-300 underline rounded-2xl'>Link</button>
                        <button
                            disabled
                            className='px-5 py-2 text-sm bg-blue-300 text-white border border-transparent transition duration-300  disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed disabled:border-gray-100 disabled:hover:text-white rounded-2xl '>Success
                        </button>
                    </div>
                </div>


                <div>
                    <h1 className='text-2xl text-black font-semibold py-5'></h1>
                    <div className='flex md:flex-row flex-col space-x-5'>
                        <button className=' px-5 py-2 text-sm bg-gray-100 border-gray-300 rounded-2xl'>Default</button>
                        <button className=' px-5 py-2 text-sm bg-white hover:text-white
                      hover:bg-blue-700 text-blue-700 border-1 border-gray-300 transition duration-300 rounded-2xl'>Primary</button>
                        <button className=' px-5 py-2 text-sm bg-white text-blue-400
                      hover:bg-blue-400 hover:text-white border-1 border-gray-300 transition duration-300 rounded-2xl'>Sucess</button>
                        <button className=' px-5 py-2 text-sm bg-white text-blue-500
                      hover:bg-blue-500 hover:text-white border-1 border-gray-300 transition duration-300 rounded-2xl'>Info</button>
                        <button className=' px-5 py-2 text-sm bg-white text-yellow-300
                      hover:bg-yellow-300 hover:text-white border-1 border-yellow-300 transition duration-300 rounded-2xl'>Warning</button>
                        <button className=' px-5 py-2 text-sm bg-white text-red-500
                      hover:bg-red-500 hover:text-white border-1 border-red-500 transition duration-300 rounded-2xl'>Danger</button>
                        <button className=' px-5 py-2 text-sm bg-gray-100 text-gray-800
                      hover:bg-transparent cursor-pointer  transition duration-300 underline rounded-2xl'>Link</button>
                        <button
                            disabled
                            className='px-5 py-2 text-sm bg-blue-300 text-white border border-transparent transition duration-300  disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed disabled:border-gray-100 disabled:hover:text-white rounded-2xl '>Success
                        </button>
                    </div>
                </div>


                <div>
                    <h1 className='text-2xl text-black font-semibold py-10'></h1>
                    <div className='flex md:flex-row flex-col space-x-5'>
                        <button className=' px-5 py-2 text-sm bg-gray-100 border-gray-300 rounded-2xl'>Default</button>
                        <button className=' px-5 py-2 text-sm bg-blue-700 text-white
                      hover:bg-transparent hover:text-blue-700 border-1 border-gray-300 transition duration-300 rounded-2xl'>Primary</button>
                        <button className=' px-5 py-2 text-sm bg-blue-300 text-white
                      hover:bg-transparent hover:text-blue-400 border-1 border-gray-300 transition duration-300 rounded-2xl'>Sucess</button>
                        <button className=' px-5 py-2 text-sm bg-blue-500 text-white
                      hover:bg-transparent hover:text-blue-700 border-1 border-gray-300 transition duration-300 rounded-2xl'>Info</button>
                        <button className=' px-5 py-2 text-sm bg-yellow-300 text-white
                      hover:bg-transparent hover:text-yellow-300 border-1 border-yellow-300 transition duration-300 rounded-2xl'>Warning</button>
                        <button className=' px-5 py-2 text-sm bg-red-500 text-white
                      hover:bg-transparent hover:text-red-500 border-1 border-red-500 transition duration-300 rounded-2xl'>Danger</button>

                    </div>
                </div>


                <div>
                    <h1 className='text-2xl text-black font-semibold py-5'></h1>
                    <div className='flex md:flex-row flex-col space-x-5'>
                        <button className=' px-5 py-2 text-sm bg-gray-100 border-gray-300 rounded-2xl'>Default</button>
                        <button className=' px-5 py-2 text-sm bg-white hover:text-white
                      hover:bg-blue-700 text-blue-700 border-1 border-gray-300 transition duration-300 rounded-2xl'>Primary</button>
                        <button className=' px-5 py-2 text-sm bg-white text-blue-400
                      hover:bg-blue-400 hover:text-white border-1 border-gray-300 transition duration-300 rounded-2xl'>Sucess</button>
                        <button className=' px-5 py-2 text-sm bg-white text-blue-500
                      hover:bg-blue-500 hover:text-white border-1 border-gray-300 transition duration-300 rounded-2xl'>Info</button>
                        <button className=' px-5 py-2 text-sm bg-white text-yellow-300
                      hover:bg-yellow-300 hover:text-white border-1 border-yellow-300 transition duration-300 rounded-2xl'>Warning</button>
                        <button className=' px-5 py-2 text-sm bg-white text-red-500
                      hover:bg-red-500 hover:text-white border-1 border-red-500 transition duration-300 rounded-2xl'>Danger</button>


                    </div>
                </div>



                <div>
                    <h1 className='text-2xl text-black font-semibold py-10'></h1>
                    <div className='flex md:flex-row flex-col space-x-5'>

                        <button className=' px-8 py-4 text-sm bg-blue-700 text-white
                      hover:bg-transparent hover:text-blue-700 border-1 border-gray-300 transition duration-300'>Extra Large</button>
                        <button className=' px-8 py-1 text-sm bg-blue-300 text-white
                      hover:bg-transparent hover:text-blue-400 border-1 border-gray-300 transition duration-300'>Large</button>
                        <button className=' px-5 py-1 text-sm bg-blue-500 text-white
                      hover:bg-transparent hover:text-blue-700 border-1 border-gray-300 transition duration-300'>Default</button>
                        <button className=' px-5 py-1 text-sm bg-yellow-300 text-white
                      hover:bg-transparent hover:text-yellow-300 border-1 border-yellow-300 transition duration-300'>Medium</button>
                        <button className=' px-5 py- text-sm bg-red-500 text-white
                      hover:bg-transparent hover:text-red-500 border-1 border-red-500 transition duration-300'>Small</button>

                    </div>
                </div>


                <div>
                    <h1 className='text-2xl text-black font-semibold py-5'></h1>
                    <div className='flex md:flex-row flex-col space-x-5'>
                        <button className=' px-5 py-2 text-sm bg-gray-100 border-gray-300'>Default</button>
                        <button className=' px-5 py-2 text-sm bg-white hover:text-white
                      hover:bg-blue-700 text-blue-700 border-1 border-gray-300 transition duration-300'>Primary</button>
                        <button className=' px-5 py-2 text-sm bg-white text-blue-400
                      hover:bg-blue-400 hover:text-white border-1 border-gray-300 transition duration-300'>Sucess</button>
                        <button className=' px-5 py-2 text-sm bg-white text-blue-500
                      hover:bg-blue-500 hover:text-white border-1 border-gray-300 transition duration-300'>Info</button>
                        <button className=' px-5 py-2 text-sm bg-white text-yellow-300
                      hover:bg-yellow-300 hover:text-white border-1 border-yellow-300 transition duration-300'>Warning</button>
                        <button className=' px-5 py-2 text-sm bg-white text-red-500
                      hover:bg-red-500 hover:text-white border-1 border-red-500 transition duration-300'>Danger</button>

                    </div>
                </div>

                {/* left Align  */}

                <div className='py-20'>

                    <h1 className=' text-3xl tracking-tight'>Left Aligned</h1>
                    <div className='flex md:flex-row flex-col mt-5 md:space-x-5'>
                        <img src={d} alt="" />
                        <p>Recently, the US Federal government banned online casinos from operating in America by making it illegal to transfer money to them through any US bank or payment system. As a result of this law, most of the popular online casino networks such as Party Gaming and PlayTech left the United States. Overnight, online casino players found themselves being chased by the Federal government. But, after a fortnight, the online casino industry came up with a solution and new online casinos started taking root. These began to operate under a different business umbrella, and by doing that, rendered the transfer of money to and from them legal. A major part of this was enlisting electronic banking systems that would accept this new clarification and start doing business with me. Listed in this article are the electronic banking systems that accept players from the United States that wish to play in online casinos.</p>
                    </div>

                </div>

                <div className='py-20 '>

                    <h1 className=' text-3xl tracking-tight'>Right Aligned</h1>
                    <div className='flex md:flex-row flex-col  md:flex-row-reverse mt-5 md:space-y-5 '>
                        <img src={d} alt="" className='md:ml-5' />
                        <p className=''>Over time, even the most sophisticated, memory packed computer can begin to run slow if we don't do something to prevent it. The reason why has less to do with how computers are made and how they age and more to do with the way we use them. You see, all of the daily tasks that we do on our PC from running programs to downloading and deleting software can make our computer sluggish. To keep this from happening, you need to understand the reasons why your PC is getting slower and do something to keep your PC running at its best. You can do this through regular maintenance and PC performance optimization programs <br /><span className='md:flex md:mt-10 md:whitespace-nowrap'>Before we discuss all of the things that could be affecting your PC's performance, let's talk a little about what symptoms</span></p>
                    </div>

                </div>


                {/* <div>
                    <h1 className='text-3xl'>Definition</h1>
                    <div className='grid md:grid-cols-3 grid-cols-1 md:mt-10 space-x-5'>
                        <div className='flex-1 l'>
                            <h1 className='text-2xl text-black '>Definition 01</h1>
                        <p className='md:mt-5 text-gray-700 tracking-normal'>Recently, the US Federal government banned online casinos from operating in America by making it illegal to transfer money to them through any US bank or payment system. As a result of this law, most of the popular online casino networks</p>
                        </div>
                        <div className='flex-1'>
                            <h1 className='text-2xl text-black'>Definition 02</h1>
                        <p className='md:mt-5 text-gray-700 tracking-normal'>Recently, the US Federal government banned online casinos from operating in America by making it illegal to transfer money to them through any US bank or payment system. As a result of this law, most of the popular online casino networks</p>
                        </div>
                        <div className='flex-1'>
                            <h1 className='text-2xl text-black'>Definition 03</h1>
                        <p className='md:mt-5 text-gray-700 tracking-normal'>Recently, the US Federal government banned online casinos from operating in America by making it illegal to transfer money to them through any US bank or payment system. As a result of this law, <br /> most of the popular online casino networks</p>
                        </div>
                    </div>
                </div> */}

                <div>
                    <h1 className='text-3xl md:py-0 py-5'>Definition</h1>

                    <div className='grid md:grid-cols-3 grid-cols-1 md:mt-10 gap-6'>

                        <div>
                            <h1 className='text-2xl text-black'>Definition 01</h1>
                            <p className='md:mt-5 mt-3 text-gray-800 tracking-normal'>
                                Recently, the US Federal government banned online casinos from operating in America by making it illegal to transfer money to them through any US bank or payment system. As a result of this law, most of the popular online casino networks
                            </p>
                        </div>

                        <div>
                            <h1 className='text-2xl text-black'>Definition 02</h1>
                            <p className='md:mt-5 mt-3 text-gray-800 tracking-normal'>
                                Recently, the US Federal government banned online casinos from operating in America by making it illegal to transfer money to them through any US bank or payment system. As a result of this law, most of the popular online casino networks
                            </p>
                        </div>

                        <div>
                            <h1 className='text-2xl text-black'>Definition 03</h1>
                            <p className='md:mt-5 mt-3 text-gray-800 tracking-normal'>
                                Recently, the US Federal government banned online casinos from operating in America by making it illegal to transfer money to them through any US bank or payment system. As a result of this law, most of the popular online casino networks
                            </p>
                        </div>

                    </div>
                </div>


                <h1 className='text-3xl md:py-0 md:mt-20 py-5'>Block Quotes</h1>

                <div className='bg-gray-50 md:mt-10 border-l-2 border-blue-700'>
                    <p className='p-10'>"Recently, the US Federal government banned online casinos from operating in America by making it illegal to transfer money to them through any US bank or payment system. As a result of this law, most of the popular online casino networks such as Party Gaming and PlayTech left the United States. Overnight, online casino players found themselves being chased by the Federal government. But, after a fortnight, the online casino industry came up with a solution and new online casinos started taking root. These began to operate under a different business umbrella, and by doing that, rendered the transfer of money to and from them legal. A major part of this was enlisting electronic banking systems that would accept this new clarification and start doing business with me. Listed in this article are the electronic banking"</p>
                </div>

                <h1 className='text-3xl md:py-0 md:mt-20 py-5'>Image Gallery</h1>

                <div className='grid md:grid-cols-3 grid-cols-1 gap-6 mt-10'>
                    <img
                        src={element1}
                        alt=""
                        className='w-full h-55 object-cover'
                    />
                    <img
                        src={element2}
                        alt=""
                        className='w-full h-55 object-cover'
                    />
                    <img
                        src={element3}
                        alt=""
                        className='w-full h-55 object-cover'
                    />
                </div>

                 <div className='grid md:grid-cols-2 grid-cols-1 gap-6 mt-10'>
                    <img
                        src={element4}
                        alt=""
                        className='w-full h-55 object-cover'
                    />
                    <img
                        src={element5}
                        alt=""
                        className='w-full h-55 object-cover'
                    />
                    
                </div>




                <div className='grid md:grid-cols-3 grid-cols-1 gap-6 mt-10'>
                    <img
                        src={element6}
                        alt=""
                        className='w-full h-55 object-cover'
                    />
                    <img
                        src={element7}
                        alt=""
                        className='w-full h-55 object-cover'
                    />
                    <img
                        src={element8}
                        alt=""
                        className='w-full h-55 object-cover'
                    />
                </div>

            </div>
        </section>
    )
}

export default Element