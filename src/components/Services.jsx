import React from 'react'
import imageOne from '../assets/img-portfolio.png';
import SubHeading from './SubHeading';
import PortfolioList from './PortfolioList';
const Services = () => {
  return (
    <div className='md:pt-44 md:px-24 grid grid-cols-2 gap-6 items-center'>
      <div className="">
        <img src={imageOne} alt="" className='max-w-full' />
      </div>
      <div>
        <SubHeading mainText='Crypto landing page' highlightText='template'/>
        <h2 className='text-5xl py-3 tracking-wide font-medium text-white max-w-3/4'>Create your cryptocurrency portfolio today</h2>
        <p className='text-lg text-white/80'>Coinbase has a variety of features that make it the best place to start trading.</p>
        <div>
          <PortfolioList/>
        </div>
      </div>
    </div>
  )
}

export default Services
