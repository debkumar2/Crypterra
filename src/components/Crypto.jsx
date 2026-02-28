import React from 'react'
import SubHeading from './SubHeading'
import { policyPara } from '../assets/assets'
import { TbArrowBarRight } from 'react-icons/tb'
import imageThree from '../assets/img-upgrade.png';

const Crypto = () => {
  return (
    <div className='py-20 grid grid-cols-2 md:px-24 gap-10'>
      <div className="">
        <SubHeading mainText='Crypterra' highlightText='upgrade' />
        <h2 className='text-5xl py-3 tracking-wide font-medium text-white'>Upgrade your crypto business</h2>
        <p className='text-lg text-white/80'>Get faster, safer, more affordable cloud object storage with no centeral point of failure.</p>
        <div className='grid grid-cols-2 gap-6 py-8'>
          {policyPara.map((item, index) => (
            <div key={index} className='flex items-center gap-4'>
              <div className='w-7 h-7 border border-[#99e39e] rounded-full flex items-center justify-center hover:bg-[#99e39e] duration-300 hover:translate-x-1 text-white hover:text-black'>
              <TbArrowBarRight className='duration-300'/>
              </div>
              <p className='text-md text-white/80'>{item}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="">
        <img src={imageThree} alt="" />
      </div>
    </div>
  )
}

export default Crypto
