import React from 'react'
import hero1 from '../../assets/h1_hero.webp'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/autoplay'

const Hero = () => {
  const slides = [
    {
      subtitle: 'EXPORT CONSTRUCTION',
      title1: 'Advance',
      title2: 'Construction',
    },
    {
      subtitle: 'ADVANCE CONSTCTION',
      title1: 'Modern',
      title2: 'Architecture',
    },
   
  ]

  return (
    <section
      className="relative md:w-full md:h-screen h-[400px] bg-cover bg-center"
      style={{ backgroundImage: `url(${hero1})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 flex items-center h-full">
        <div className="container mx-auto px-5 text-white">

          {/* Swiper for full text replacement */}
          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            loop={true}
            spaceBetween={0}
            slidesPerView={1}
            className="text-container"
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={index}>
                <div className="transition-all duration-1000 ease-in-out">
                  <p className="uppercase md:text-sm mb-4 flex flex-row">
                    <span className='border-b-3 border-amber-700 w-[20px] mb-2 mr-1'></span>
                    {slide.subtitle}
                  </p>

                  <h1 className="text-3xl md:text-9xl font-bold uppercase text-amber-700">
                    {slide.title1}
                  </h1>

                  <h1 className="text-3xl md:text-9xl font-bold uppercase md:ml-20 text-zinc-500">
                    {slide.title2}
                  </h1>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Button remains same */}
          <button className="mt-6 cursor-pointer flex">
            <span className='border-b-3 border-amber-700 w-[20px] mb-3 mr-1'></span>
            Our Services
          </button>

        </div>
      </div>
    </section>
  )
}

export default Hero
