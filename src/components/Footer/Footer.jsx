import React from 'react';
import Footerlogo from '../../assets/loder-logo.webp';
import Footerimg from '../../assets/map-footer.webp';
import { FaHeart } from "react-icons/fa";

const Footer = () => {
  return (
    <section className='bg-black'>

      {/* Main Wrapper */}
      <div className='flex flex-col md:flex-row w-full py-16'>

        {/* Column 1 */}
        <div className='md:flex-[2] px-6 md:px-20 md:py-10 text-start md:text-left mb-10 md:mb-0'>
          <div className='flex justify-start items-center gap-3'>
            <img src={Footerlogo} alt="" className='h-10 w-8 object-contain' />
            <h1 className='text-white text-3xl font-bold tracking-wide'>
              Constroction
            </h1>
          </div>

          <p className='text-zinc-400 font-semibold tracking-wider text-[15px] mt-6 leading-relaxed md:w-[300px] w-full'>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit sed do
            eiusmod tempor incididunt ut labore.
          </p>
        </div>

        {/* Column 2 */}
        <div className='md:flex-1 px-6 md:px-20 md:py-10 py-5 text-start md:text-left mb-10 md:mb-0'>
          <h1 className='text-white text-2xl font-semibold mb-6 whitespace-nowrap'>
            Quick Links
          </h1>

          <ul className='text-zinc-400 space-y-5 text-sm'>
            <li><a href="" className='hover:text-orange-500 transition'>About</a></li>
            <li><a href="" className='hover:text-orange-500 transition'>Services</a></li>
            <li><a href="" className='hover:text-orange-500 transition'>Project</a></li>
            <li><a href="" className='hover:text-orange-500 transition'>Contact Us</a></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className='md:flex-[2] px-6 md:py-10 py-5 text-start md:text-left mb-10 md:mb-0'>
          <h1 className='text-2xl font-semibold mb-6 text-zinc-800'>
            Contact
          </h1>

          <p className='text-zinc-400 md:text-lg mb-3'>
            198 West 21th Street, Suite 721 New York, NY 10010
          </p>

          <p className='text-zinc-400 text-sm mb-5'>
            Phone: +95 (0) 123 456 789
          </p>
          <p className='text-zinc-400 text-sm'>
            Cell: +95 (0) 123 456 789
          </p>
        </div>

        {/* Column 4 */}
        <div className='md:flex-[1] flex flex-col items-center md:items-start px-6 md:px-0 md:py-10 py-5 w-full'>

          <div className='flex flex-col md:flex-row w-full bg-zinc-800 overflow-hidden'>
            <input
              type="text"
              placeholder='Email address...'
              className='flex-1 bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500'
            />
            <button className='px-6 py-3 whitespace-nowrap text-sm font-medium bg-black hover:bg-orange-600 transition uppercase mt-2 md:mt-0 md:ml-2'>
              Sign Up
            </button>
          </div>

          <img src={Footerimg} alt="" className='mt-10 w-full md:w-auto' />
        </div>

      </div>

      {/* Bottom Copyright */}
      <div className='px-5 md:px-20 py-6 md:py-10 text-start md:text-left'>
        <p className='flex flex-col md:flex-row justify-start items-start md:items-center gap-1 text-zinc-600 text-sm md:text-base'>
          <span>
            Copyright ©2026 All rights reserved |
          </span>

          <span className='flex items-center gap-1'>
            This template is made with
            <span className='text-orange-600 text-lg'>
              <FaHeart />
            </span>
            by
            <span className='text-orange-600 underline'>
              Colorlib
            </span>
          </span>
        </p>
      </div>

    </section>
  );
}

export default Footer;