import React, { useEffect } from 'react'
import News1 from '../../assets/david_1.webp'
import News2 from '../../assets/david_2.webp'
import AOS from 'aos';
import 'aos/dist/aos.css'
const LatestNews = () => {

    useEffect(() => {
              AOS.init({
                  offset: 100,
                  duration: 600,
                  easing: 'ease-in-out',
                  once: true,
                  startEvent: 'DOMContentLoaded'
              });
      
              setTimeout(() => {
                  AOS.refreshHard();
              }, 500);
      
          }, [])
    return (
        <section>
            <div className='md:px-20 px-5 py-20'>
                <h1 data-aos='fade-up' data-aos-delay='100' className='md:text-6xl text-3xl text-black font-extrabold uppercase tracking-tight'>Latest News</h1>

                <div data-aos='fade-up' data-aos-delay='150' className='grid md:grid-cols-2 grid-cols-1 gap-10 mt-10'>
                    {News.map((item, index) => (
                        <div key={index}>
                            <div className='absolute bg-orange-600  w-20 h-20 mb-10 z-10 text-center items-center justify-center flex flex-col'>
                                <h1 className='text-white text-2xl font-semibold'>24</h1>
                                <h1 className='text-white text-lg'>Nov</h1>
                            </div>
                            <img src={item.image} alt="" className=' relative bg-cover bg-center' />
                            
                            <div className='px-10 py-10 bg-blue-950'>
                               <div className='flex gap-4'>
                                 <span className='border-l-1 border-white h-4 mt-1'></span>
                                <p className='text-zinc-400 '>{item.description}</p>
                               </div>

                            <h1 className='text-3xl text-white mt-10 font-semibold hover:text-orange-500 transition duration-300 cursor-pointer'>{item.title}</h1>

                            <button className='text-orange-600 mt-10 border-b-1 border-black/30 hover:border-orange-500 transition duration-300 cursor-pointer'>
                                READ MORE <span>>></span>
                            </button>
                            </div>
                        </div>
                    ))}
                </div>
                

            </div>
        </section>
    )
}

export default LatestNews


const News = [
    {
        id: 1,
        description: 'Properties',
        title: 'Footprints in Time is perfect House in Kurashiki',
        image: News1
    },
    {
        id: 2,
        description: 'Properties',
        title: 'Footprints in Time is perfect House in Kurashiki',
        image: News2
    },
]