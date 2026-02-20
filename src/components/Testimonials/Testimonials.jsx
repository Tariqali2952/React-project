import React, { useEffect } from 'react';
import TestimonialImg from '../../assets/section-bg2.webp';
import { FaRegNoteSticky } from "react-icons/fa6";
import AOS from 'aos';
import 'aos/dist/aos.css'
// Swiper imports
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const Testimonials = () => {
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

  const testimonialData = [
    {
      icons: 2,
      text: "Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim. Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjn..",
      name: "Jessya Inn",
      designation: "Co Founder"
    },
    {
      icons: 2,
      text: "Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim. Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjn.",
      name: "John Doe",
      designation: "CEO"
    },
    {
      icons: 2,
      text: "Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim. Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjn.",
      name: "Jane Smith",
      designation: "Designer"
    }
  ];

  return (
    <section className='md:mt-0 mt-20 md:mb-30 relative'>
      <div 
        className='bg-cover bg-center w-full h-[700px]'
        style={{ backgroundImage: `url(${TestimonialImg})` }}
      >
        {/* Heading */}
        <div className='md:px-30 px-5 md:pt-40 pt-20'>
          <h1 data-aos='fade-up' data-aos-delay='100' className='text-white md:text-7xl text-3xl md:mt-0 mt-14  uppercase font-extrabold'>
            Testimonial
          </h1>
        </div>

        {/* Swiper Content */}
        <div data-aos='fade-up' data-aos-delay='150' className="absolute md:top-[300px]  top-[200px] w-full md:w-[900px] md:ml-50">
          <Swiper
            modules={[Autoplay,]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            autoplay={false}
            navigation={true}
            breakpoints={{
              768: { slidesPerView: 1 }
            }}
            className="md:px-30 px:5"
          >
            {testimonialData.map((item, idx) => (
              <SwiperSlide key={idx}>
                <div className='flex flex-col md:px-10 px-3 text-start md:text-left max-w-[900px] mx-auto'>
                  <div className={`flex  justify-start gap-3 text-orange-600 text-6xl`}>
                    {Array(item.icons).fill(0).map((_, i) => (
                      <FaRegNoteSticky key={i} />
                    ))}
                  </div>
                  <p className='text-zinc-400 mt-5 font-semibold leading-relaxed'>
                    {item.text}
                  </p>
                  <div className=' border-l-2 border-orange-600 md:px-5 px-3 md:ml-0 mt-10 md:pl-4 inline-block'>
                    <h1 className='text-white font-semibold'>{item.name}</h1>
                    <p className='text-zinc-400'>{item.designation}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
