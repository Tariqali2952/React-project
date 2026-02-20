import React, { useEffect, useState } from 'react';
import { FaInstagram, FaLinkedin, FaTwitter, FaFacebookF, FaBars, FaTimes } from "react-icons/fa";
import logo1 from '../../assets/loder-logo.webp';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FaXTwitter } from 'react-icons/fa6';
import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";
const Navbar = () => {
  const [sticky, setSticky] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState({ blog: false, pages: false });

  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 500,
      easing: 'ease-in-out',
      once: true
    });

    const handleScroll = () => {
      const heroHeight = 600; // adjust to your hero section height
      setSticky(window.scrollY > heroHeight);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => setMobileOpen(!mobileOpen);

  const toggleMobileDropdown = (key) => {
    setMobileDropdown((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <header>
      {/* Top Info Bar */}
      <nav className="hidden md:flex w-full h-[60px] bg-[#1f2b38]/90 justify-between items-center border-b border-gray-500 px-30 font-oswald transition-all duration-500 ease-in-out">
        <div className='flex text-white gap-x-6 text-sm'>
          <p>+(123) 1234-567-8901</p>
          <p>info@domain.com</p>
          <p>Mon - Sat 8:00 - 17:30, Sunday - CLOSED</p>
        </div>

        <div className="flex text-white gap-6 text-sm">
          <a href="#" className='hover:text-orange-500 transition duration-500 hover:rotate-y-180'><FaXTwitter /></a>
          <a href="#" className='hover:text-orange-500 transition duration-500 hover:rotate-y-180'><FaFacebookF /></a>
          <a href="#" className='hover:text-orange-500 transition duration-500 hover:rotate-y-180'><FaLinkedin /></a>
          <a href="#" className='hover:text-orange-500 transition duration-500 hover:rotate-y-180'><FaInstagram /></a>
        </div>
      </nav>

      {/* Second Navbar */}
      <nav
        className={`
          flex w-full justify-between items-center transition-all duration-300 ease-in-out px-6 md:px-30
          ${sticky
            ? 'fixed top-0 left-0 h-[60px] bg-[#1f2b38]/90 shadow-xl backdrop-blur-sm z-50'
            : 'relative h-[120px] bg-[#1f2b38]/90'
          }
        `}
      >
        {/* Logo */}
        <a href="#" className='flex items-center gap-2 text-white font-oswald font-semibold text-2xl md:text-4xl'>
          <img src={logo1} alt="logo" className='w-[60px] h-[60px] object-contain' />
          Construction
        </a>

        {/* Desktop Menu */}
        <ul className='hidden md:flex text-white gap-8 ml-10 text-sm font-semibold items-center transition-all duration-500'>

          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `hover:text-orange-500 transition duration-300 ${isActive ? "text-orange-500" : ""
                }`
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `hover:text-orange-500 transition duration-300 ${isActive ? "text-orange-500" : ""
                }`
              }
            >
              About
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/projects"
              className={({ isActive }) =>
                `hover:text-orange-500 transition duration-300 ${isActive ? "text-orange-500" : ""
                }`
              }
            >
              Projects
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/services"
              className={({ isActive }) =>
                `hover:text-orange-500 transition duration-300 ${isActive ? "text-orange-500" : ""
                }`
              }
            >
              Services
            </NavLink>
          </li>

          {/* Blog Dropdown */}
          <li className='relative group'>
            <NavLink
              to="/blog"
              className={({ isActive }) =>
                `block font-medium text-sm capitalize py-2 md:py-20 hover:text-orange-500 transition duration-300 ${isActive ? "text-orange-500" : ""
                }`
              }
            >
              Blog
            </NavLink>

            <ul className='absolute left-0 md:-left-10 top-full w-[150px] bg-white text-black border-t-4 border-orange-500 opacity-0 group-hover:opacity-100 scale-0 group-hover:scale-100 transform transition-all duration-300 origin-top z-50 md:-mt-8'>

              <li className='p-2 hover:text-orange-400'>
                <NavLink to="/blog">
                  Blog
                </NavLink>
              </li>

              <li className='p-2 hover:text-orange-400'>
                <NavLink to="/blog-details">
                  Blog Details
                </NavLink>
              </li>

            </ul>
          </li>

          {/* Pages Dropdown */}
          <li className='relative group'>
            <NavLink
              to="/element"
              className={({ isActive }) =>
                `block font-medium text-sm capitalize md:py-20 py-10 hover:text-orange-500 transition duration-300 ${isActive ? "text-orange-500" : ""
                }`
              }
            >
              Pages
            </NavLink>

            <ul className='absolute left-0 md:-left-10 top-full w-[150px] bg-white text-black border-t-4 border-orange-500 opacity-0 group-hover:opacity-100 scale-0 group-hover:scale-100 transform transition-all duration-300 origin-top z-50 md:-mt-8'>

              <li className='p-2 hover:text-orange-400'>
                <NavLink to="/element">
                  Element
                </NavLink>
              </li>

              <li className='p-2 hover:text-orange-400'>
                <NavLink to="/project-details">
                  Project Details
                </NavLink>
              </li>

              <li className='p-2 hover:text-orange-400'>
                <NavLink to="/services-details">
                  Services Details
                </NavLink>
              </li>

            </ul>
          </li>

          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `hover:text-orange-600 transition duration-300 ${isActive ? "text-orange-500" : ""
                }`
              }
            >
              Contact
            </NavLink>
          </li>

        </ul>

        {/* Desktop Contact Button */}
        <div className='hidden md:flex ml-auto'>
          <button className="relative overflow-hidden uppercase text-white flex justify-center items-center bg-[#ff5f13] px-6 py-3 rounded-lg transition-colors duration-500 ease-out
            before:absolute before:top-0 before:left-0 before:h-full before:w-0 before:bg-orange-600 before:transition-all before:duration-300 before:ease-out 
            hover:before:w-full hover:text-black">
            <span className="relative z-10">Contact Now</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className='md:hidden flex items-center ml-auto z-50'>
          <button onClick={toggleMobileMenu} className='text-white text-3xl focus:outline-none'>
            {mobileOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`
        fixed top-0 left-0 h-full w-full md:hidden bg-[#1f2b38] text-white transform transition-transform duration-500 ease-in-out z-40
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <ul className='flex flex-col mt-24 gap-6 px-6'>
          <li><a href="#" onClick={toggleMobileMenu}>Home</a></li>
          <li><a href="#" onClick={toggleMobileMenu}>About</a></li>
          <li><a href="#" onClick={toggleMobileMenu}>Projects</a></li>
          <li><a href="#" onClick={toggleMobileMenu}>Services</a></li>

          {/* Mobile Blog Dropdown */}
          <li>
            <button onClick={() => toggleMobileDropdown('blog')} className='flex justify-between w-full items-center'>
              Blog
              <span className='text-orange-500'>{mobileDropdown.blog ? '-' : '+'}</span>
            </button>
            {mobileDropdown.blog && (
              <ul className='flex flex-col gap-2 pl-4 mt-2 text-sm'>
                <li><a href="#" onClick={toggleMobileMenu}>Blog</a></li>
                <li><a href="#" onClick={toggleMobileMenu}>Blog Details</a></li>
              </ul>
            )}
          </li>

          {/* Mobile Pages Dropdown */}
          <li>
            <button onClick={() => toggleMobileDropdown('pages')} className='flex justify-between w-full items-center'>
              Pages
              <span className='text-orange-500'>{mobileDropdown.pages ? '-' : '+'}</span>
            </button>
            {mobileDropdown.pages && (
              <ul className='flex flex-col gap-2 pl-4 mt-2 text-sm'>
                <li><a href="#" onClick={toggleMobileMenu}>Element</a></li>
                <li><a href="#" onClick={toggleMobileMenu}>Project Details</a></li>
                <li><a href="#" onClick={toggleMobileMenu}>Services Details</a></li>
              </ul>
            )}
          </li>

          <li><a href="#" onClick={toggleMobileMenu}>Contact</a></li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;



