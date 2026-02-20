import React, { useEffect, useState } from 'react'
import Talk1 from '../../assets/section-bg2.webp'
import Talk2 from '../../assets/section-bg3.webp'
import AOS from 'aos';
import 'aos/dist/aos.css'

const Talk = () => {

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

    // simple counter function (1 sec animation)
    const useCounter = (end, duration = 1000) => {
        const [count, setCount] = useState(1);

        useEffect(() => {
            let start = 1;
            const increment = end / (duration / 16);

            const timer = setInterval(() => {
                start += increment;

                if (start >= end) {
                    start = end;
                    clearInterval(timer);
                }

                setCount(Math.floor(start));
            }, 16);

            return () => clearInterval(timer);
        }, [end, duration]);

        return count;
    };

    const count1 = useCounter(34);
    const count2 = useCounter(76);
    const count3 = useCounter(8);

    return (
        <section className='md:pb-30'>
            <div className='w-full h-screen md:h-[800px] bg-cover bg-center ' style={{ backgroundImage: `url(${Talk1})` }}>
                
                <div className='md:px-35 px-5 md:py-50 py-20 md:justify-start'>
                    <h1 data-aos='fade-up' data-aos-delay='150' className='text-white md:text-6xl text-3xl tracking-tight uppercase font-extrabold font-oswal '>
                        Let's talk with us
                    </h1>

                    <p data-aos='fade-up' data-aos-delay='200' className='text-white py-15 md:max-w-[70%] w-full'>
                        Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. 
                        Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.
                    </p>

                    <button 
                        data-aos='fade-up' 
                        data-aos-delay='250' 
                        className="relative overflow-hidden uppercase text-black md:flex justify-end items-end bg-[#fff] px-4 py-3 transition-colors duration-500 ease-out
                        before:absolute before:top-0 before:left-0 before:h-0 before:w-full before:bg-orange-600 before:transition-all before:duration-300 before:ease-out 
                        hover:before:h-full hover:text-white"
                    >
                        <span className="relative z-10">Contact Us</span>
                    </button>
                </div>

                <div className="px-6 md:px-20">
                    <div
                        className="flex md:flex-row flex-col justify-center items-center md:h-50 h-120 md:space-x-50 space-y-10 bg-cover bg-center md:-mt-10"
                        style={{ backgroundImage: `url(${Talk2})` }}
                    >
                        <div data-aos='fade-up' data-aos-delay='200' className='md:mt-10 '>
                            <h1 className='text-white text-lg uppercase md:ml-17'>Machinery</h1>
                            <h1 className='text-white text-5xl font-bold'>
                                {count1} <span className='font-medium'>Tools</span>
                            </h1>
                        </div>

                        <div data-aos='fade-up' data-aos-delay='200' className='md:mt-10'>
                            <h1 className='text-white text-lg uppercase md:ml-17'>Machinery</h1>
                            <h1 className='text-white text-5xl font-bold'>
                                {count2} <span className='font-medium'>Tools</span>
                            </h1>
                        </div>

                        <div data-aos='fade-up' data-aos-delay='200'>
                            <h1 className='text-white text-lg uppercase md:ml-17'>Machinery</h1>
                            <h1 className='text-white text-5xl font-bold'>
                                {count3.toString().padStart(2, "0")} <span className='font-medium'>Tools</span>
                            </h1>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    )
}

export default Talk
