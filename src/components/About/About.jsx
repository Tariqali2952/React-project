import React, { useEffect } from 'react'
import about1 from '../../assets/safe_in.webp'
import AOS from 'aos';
import 'aos/dist/aos.css'
import Testimonials from '../Testimonials/Testimonials';
import Blog1 from '../../assets/about.webp'
const About = () => {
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
    <section className="md:mt-20  -my-20 ">
      
      <div className="flex flex-col md:flex-row items-center">

        {/* Left Text */}
        <div className="w-full md:w-[50%] md:text-start text-center   md:px-6 md:mt-20">
          <h1 data-aos='fade-right' data-aos-delay='50' className="text-4xl md:text-7xl font-extrabold uppercase mb-6 whitespace-nowrap tracking-wide ">
            Who We Are
          </h1>

          <p data-aos='fade-right' data-aos-delay='100' className="text-lg font-bold mb-4 md:max-w-120 md:px-0 px-10 md:mt-20">
            Mollit anim laborum duis au dolor in voluptcate velit ess cillum dolore eu lore dsu quality mollit anim laborumuis au dolor in voluptate velit cillu.
          </p>

          <p data-aos='fade-right' data-aos-delay='100' className="text-sm text-gray-600 md:max-w-120 mb-8 md:mt-20">
            Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.


          </p>

          <button data-aos='fade-right' data-aos-delay='200' className="bg-[#ff5f13] text-white px-13 py-5 rounded-lg hover:bg-orange-600 transition duration-500 font-bold text-sm">
            READ MORE
          </button>
        </div>

        {/* Right Image */}
        <div className="w-full md:w-[50%] h-[700px] relative md:mt-0 mt-10">
          <img data-aos='fade-left' data-aos-delay='200'
            src={about1}
            alt="About"
            className="w-full h-full object-cover"
          />

          <div className='w-50 h-50 bg-blue-900 flex justify-center items-center -mt-50 absolute font-extrabold'>
            <h1 className='text-white text-5xl'>
              1994 <br />Since
            </h1>
          </div>
        </div>

      </div>

      <div className='md:mt-30'>
        <Testimonials />
      </div>
    </section>





  )
}

export default About