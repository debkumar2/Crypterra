import React from 'react'
import assets from '../assets/assets';
import { NavHashLink } from 'react-router-hash-link';
const Navbar = () => {
  return (
    <div className='flex justify-between items-center md:px-24 md:py-5 fixed top-0 left-0 z-20 bg-[#000510] w-full' id='navbar'>
      <img src={assets.logo} alt="brandLogo" className='w-40 sm:w-48' />
      <ul className='flex gap-8'>
        <li><NavHashLink
          smooth
          to='/#features'
          className={({ isActive }) =>
            `text-white text-md font-semibold hover:text-[#99e39e] duration-300 ${isActive ? 'text-[#99e39e]' : ''}`}>
          Features</NavHashLink></li>
        <li><NavHashLink
          smooth
          to='/#features'
          className={({ isActive }) =>
            `text-white text-md font-semibold hover:text-[#99e39e] duration-300 ${isActive ? 'text-[#99e39e]' : ''}`}>
          Benefits</NavHashLink></li>
        <li><NavHashLink
          smooth
          to='/#features'
          className={({ isActive }) =>
            `text-white text-md font-semibold hover:text-[#99e39e] duration-300 ${isActive ? 'text-[#99e39e]' : ''}`}>
          Services</NavHashLink></li>
        <li><NavHashLink
          smooth
          to='/#features'
          className={({ isActive }) =>
            `text-white text-md font-semibold hover:text-[#99e39e] duration-300 ${isActive ? 'text-[#99e39e]' : ''}`}>
          Why Crypteera</NavHashLink></li>
        <li><NavHashLink
          smooth
          to='/#features'
          className={({ isActive }) =>
            `text-white text-md font-semibold hover:text-[#99e39e] duration-300 ${isActive ? 'text-[#99e39e]' : ''}`}>
          FAQs</NavHashLink></li>
      </ul>
      <div>
        <button className='border border-[#99e39e] rounded-lg text-[#99e39e] hover:bg-[#99e39e] hover:text-white px-4 py-2 text-sm duration-300'>Sign In</button>
        <button className='border border-[#99e39e] bg-[#99e39e] rounded-lg text-white ml-4 hover:bg-transparent hover:text-[#99e39e] px-4 py-2 text-sm duration-300'>Sign In</button>
      </div>
    </div>
  )
}

export default Navbar
