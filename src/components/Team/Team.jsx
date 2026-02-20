import React, { useEffect } from 'react'
import Team1 from '../../assets/team1.webp'
import Team2 from '../../assets/team2.webp'
import Team3 from '../../assets/team3.webp'
import AOS from 'aos';
import 'aos/dist/aos.css'
const Team = () => {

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
    <section className='md:py-30'>
      <div className='md:px-20 px-5 md:mt-0 mt-100'>
        <h1 data-aos='fade-up' data-aos-delay='50' className='text-6xl text-black font-extrabold uppercase '>Our Team</h1>
        <div className='grid md:grid-cols-3 grid-cols-1 gap-8'>
          {TeamData.map((team, index) => (
            <div data-aos='fade-up' data-aos-delay='100' key={index} className="bg-gray-50  overflow-hidden group md:mt-10 mt-10">

              {/* Image */}
              <div  className="overflow-hidden ">
                <img
                  src={team.image}
                  alt={team.name}
                  className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Text Content */}
              <div className="p-5 ">
                {/* Small Line */}
                <div className="absolute w-8 h-[2px] bg-orange-500 -ml-4 mt-3"></div>

                {/* Title */}
                <p className="relative text-orange-500 text-[12px]  mb-1 ml-5">
                  {team.title}
                </p>

                {/* Name */}
                <h1 className="text-black text-2xl font-bold  transition">
                  {team.name}
                </h1>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Team

const TeamData = [
  {
    id: 1,
    title: 'UX Designer',
    name: 'Ethan Welch',
    image: Team1


  },
  {
    id: 2,
    title: 'UX Designer',
    name: 'Ethan Welch',
    image: Team2


  },
  {
    id: 3,
    title: 'UX Designer',
    name: 'Ethan Welch',
    image: Team3


  },
]