import React from 'react'
import { portfolio } from '../assets/assets'

const PortfolioList = () => {
  return (
    <div className='py-8 max-w-[420px]'>
      {portfolio.map((item,index)=>(
        <div key={index} className='py-6 flex flex-row  gap-8 items-center border-b border-[#ffffff1a] '>
        <div className="w-10 h-10 bg-[#1f312d] rounded-full flex justify-center items-center p-2">
            <img src={item.icon} alt="" className='w-full h-full'/>
        </div>
        <h4 className='text-xl font-medium text-white'>{item.heading}</h4>
        </div>
      ))}
    </div>
  )
}

export default PortfolioList
