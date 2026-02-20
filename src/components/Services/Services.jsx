import React, { useEffect } from 'react'
import service1 from '../../assets/servicess1.webp'
import service2 from '../../assets/servicess2.webp'
import service3 from '../../assets/servicess3.webp'
import service4 from '../../assets/services_icon1.webp'
import AOS from 'aos';
import 'aos/dist/aos.css'
import { FaPlus } from "react-icons/fa6";
const Services = () => {


  const renderCard = services.map((card) => {
    useEffect(() => {
      AOS.init({
        offset: 100,
        duration: 500,
        easing: 'ease-in-out',
        once: true
      });
      AOS.refresh();
    }, [])
    return (
      <div className="group bg-white  transition-all duration-300 overflow-hidden ">

        {/* Image */}
        <div className="overflow-hidden">
          <img
            src={card.image}
            alt={card.title}
            className="w-full h-60 object-cover group-hover:scale-110 transition-transform duration-700"
          />
        </div>

        {/* Content */}
        <div className="bg-gray-50 p-6">
          <h1 className="text-lg md:text-xl lg:text-2xl font-bold  tracking-wide cursor-pointer  hover:text-orange-500 transition duration-500">
            {card.title}
          </h1>
          <button className="group flex items-center gap-4 mt-10 ">

            <span className="text-">
              Read More
            </span>

            <div className="flex items-center justify-center h-10 w-10 text-black 
                  transition-all duration-700 group-hover:bg-orange-500 group-hover:text-white">
              <FaPlus />
            </div>
          </button>
        </div>
        <div className='mt-1'>
          <img src={service4} alt="" />
        </div>

      </div>

    )
  })
  return (

    <section >
      <div data-aos='fade-up' data-aos-delay='200' className="flex flex-col px-6 md:px-12 lg:px-20 md:py-40 py-20">

        <h1 className="text-4xl md:text-5xl lg:text-6xl text-black font-extrabold uppercase tracking-tight font-oswald mb-12 ">
          Our Services
        </h1>

        {/* Services Cards */}
        <div data-aos='fade-up' data-aos-delay='300' className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">

          {renderCard}

        </div>

      </div>
    </section>

  )
}

export default Services




const services = [
  {
    id: 1,
    title: 'Engineering techniques & implementation',
    image: service1

  },
  {
    id: 2,
    title: 'Engineering techniques & implementation',
    image: service2

  },
  {
    id: 3,
    title: 'Engineering techniques & implementation',
    image: service3

  },
]