import React, { useEffect, useState } from 'react'
import project1 from '../../assets/project1.webp'
import project2 from '../../assets/project2.webp'
import project3 from '../../assets/project3.webp'
import project4 from '../../assets/project4.webp'
import project5 from '../../assets/project5.webp'
import project6 from '../../assets/project6.webp'
import { FaPlus } from 'react-icons/fa6'
import AOS from 'aos';

const Projects = () => {

    useEffect(()=>{
                    AOS.init({
                        offset:100,
                        duration:500,
                        easing:'ease-in-out',
                        once:true
                    });
                    AOS.refresh(); 
                },[])

    const categories = ['Show All', 'Interior', 'Recent', 'Bigg Building', 'Park']
    const [activeTabe, setActiveTabe] = useState('Show All')

    let filteredItems = activeTabe === 'Show All'
        ? Products : Products.filter(item => item.category === activeTabe)

    const renderCard = filteredItems.slice(0, 6).map((product, index) => (

        <div
            key={index}
            className="bg-gray-50  transition duration-300 group"
        >

            {/* Image */}
            <div className="overflow-hidden md:-mt-0 -mt-10">
                <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover relative  "
                />
                <div className='md:flex hidden absolute group-hover:bg-orange-500 w-10 h-10 -mt-5 ml-72  justify-center items-center transition duration-500 text-transparent group-hover:text-white  '>
                    <FaPlus className='' />
                </div>
            </div>

            {/* Content */}
            <div className="p-6 group-hover:bg-blue-900 transition duration-500  ">
                <h3  className="text-xl font-bold text-black mb-3 group-hover:text-white ">
                    {product.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed group-hover:text-blue-300">
                    {product.description}
                </p>
            </div>

        </div>


    ));


    return (
        <section className='md:px-20 px-5 md:py-30 md:mt-0 mt-20 '>
            <div className=''>
                <h1 data-aos='fade-up' data-aos-delay='50' className='text-4xl md:text-6xl font-extrabold uppercase tracking-tight font-oswald flex  md:justify-start items-start md:items-center'>Our Projects</h1>
                {/* tabes */}
                <div data-aos='fade-up' data-aos-delay='100' className='flex flex-wrap md:gap-5 gap-0  md:justify-end md:mr-10'>
                    {
                        categories.map((category) => {
                            return (
                                <button key={category} className={`px-2 py-3 text-lg  font-medium cursor-pointer ${activeTabe === category ? 'text-orange-500' : ''}`}
                                    onClick={() => setActiveTabe(category)}>
                                    {category}
                                </button>
                            )
                        })
                    }
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">
                    {renderCard}
                </div>

            </div>
        </section>
    )
}

export default Projects

const Products = [
    {
        id: 1,
        title: 'Floride Chemicals',
        description: 'Factory',
        category: 'Interior',
        image: project1
    },
    {
        id: 2,
        title: 'Floride Chemicals',
        description: 'Factory',
        category: 'Bigg Building',
        image: project2
    },
    {
        id: 3,
        title: 'Floride Chemicals',
        description: 'Factory',
        category: 'Recent',
        image: project3
    },
    {
        id: 4,
        title: 'Floride Chemicals',
        description: 'Factory',
        category: 'Recent',
        image: project4
    },
    {
        id: 5,
        title: 'Floride Chemicals',
        description: 'Factory',
        category: 'Interior',
        image: project5
    },
    {
        id: 6,
        title: 'Floride Chemicals',
        description: 'Factory',
        category: 'Bigg Building',
        image: project6
    },
    {
        id: 2,
        title: 'Floride Chemicals',
        description: 'Factory',
        category: 'Park',
        image: project2
    },
    {
        id: 6,
        title: 'Floride Chemicals',
        description: 'Factory',
        category: 'Park',
        image: project6
    },




]