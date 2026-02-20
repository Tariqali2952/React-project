import React from 'react'
import Blog1 from '../../assets/about.webp'
import projectdetail1 from '../../assets/project_details.webp'
const ProjectDetail = () => {
    return (
        <section>
            <div className='w-full h-screen bg-cover bg-center' style={{ backgroundImage: `url(${Blog1})` }}>
                <div className='w-full h-screen bg-black/50'>
                    <div className='px-20 py-60 text-zinc-400 md:text-7xl text-3xl uppercase font-extrabold'>
                        <h1>projects Details</h1>
                        <p className='absolute  w-18 text-orange-500 border-b-1 border-orange-500 mt-14'></p>
                        <p className=' relative text-lg font-light text-orange-600 ml-25 mt-10'>Home / projects Details</p>
                    </div>

                </div>
            </div>


            <div className='px-20 md:mt-40'>
                <img src={projectdetail1} alt="" />
                <p className='mt-10'>Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.Mollit anim laborum.Dvcuis aute iruxvfg.</p>
                <p className='mt-5'>Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.Mollit anim laborum.Dvcuis aute iruxvfg.</p>
                <h1 className='mt-10 text-3xl font-extrabold text-[#0b1c39]'>Our main goal</h1>

                <p className='mt-10'>Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.Mollit anim laborum.Dvcuis aute iruxvfg.</p>

                 <h1 className='mt-10 text-3xl font-extrabold text-[#0b1c39]'>Take a look to our challenges</h1>

                 <p className='mt-10 md:mb-30'>Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim.Mollit anim laborum.Dvcuis aute iruxvfg.</p>

            </div>
        </section>
    )
}

export default ProjectDetail