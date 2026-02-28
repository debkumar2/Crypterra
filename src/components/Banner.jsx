import React from 'react'
import { BsArrowRight } from 'react-icons/bs'
import assets, { truestedBrands } from '../assets/assets'
import CompanySlider from './CompanySlider'
import Marquee from 'react-fast-marquee'
const Banner = () => {
  return (
    <div>
      <div className='pt-48 md:px-24 grid lg:grid-flow-col gap-10'>
        <div className="text-white max-w-xl flex flex-col gap-6">
          <span className='inline-flex py-1 px-4 text-sm rounded-4xl border border-[#fff4] bg-[#0f1b1e] text-[#99e39e] max-w-fit'>Future of crypto trading</span>
          <h1 className='text-7xl tracking-wider font-medium'>Fast and Secure Cryptocurrency Exchange</h1>
          <p className='text-md'>Trade cryptocurrencies with ease, security, and advanced features on our cutting-edge platform.</p>
          <button className='inline-flex items-center py-3 px-6 bg-[#99e39e] max-w-fit text-black font-semibold rounded-xl hover:bg-[#7ab781] duration-300 cursor-pointer'>Explore More <BsArrowRight className='ml-2' /></button>
        </div>
        <div>
          <img src={assets.bannerImg} alt="" />
        </div>
      </div>
      <div className='md:px-24 py-11'>
        <CompanySlider />
        <Marquee speed={40} delay={2} gradient={true} gradientColor={[0, 5, 16]} gradientWidth={100} pauseOnHover={true} className='py-3 overflow-hidden'>
          {truestedBrands.map((brand, index) => (
            <div className='mx-4 w-[160px]'>
              <img src={brand} alt="" className='w-full' />
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  )
}

export default Banner
