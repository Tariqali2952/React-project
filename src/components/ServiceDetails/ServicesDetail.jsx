import React from 'react'
import Blog1 from '../../assets/about.webp'
import servicesdetail1 from '../../assets/services_details.webp'
const ServicesDetail = () => {
    return (
        <section>
            <div className='w-full h-screen bg-cover bg-center' style={{ backgroundImage: `url(${Blog1})` }}>
                <div className='w-full h-screen bg-black/50'>
                    <div className='px-20 py-60 text-zinc-400 md:text-5xl text-3xl uppercase font-extrabold'>
                        <h1>Engineering techniques & <br /> implementation</h1>
                        
                    </div>

                </div>
            </div>


            <div className='px-20 md:mt-40'>
                <img src={servicesdetail1} alt="" />
                <p className='mt-10'>Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.Mollit anim laborum.Dvcuis aute iruxvfg.</p>
                <p className='mt-5'>Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.Mollit anim laborum.Dvcuis aute iruxvfg.</p>
                <h1 className='mt-10 text-3xl font-extrabold text-[#0b1c39]'>How can we help?</h1>

                <p className='mt-10 md:mb-30'>Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.Mollit anim laborum.Dvcuis aute iruxvfg.</p>

                 

            </div>
        </section>
    )
}

export default ServicesDetail