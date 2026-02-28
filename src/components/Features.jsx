import React from 'react'
import SubHeading from './SubHeading'
import { cryptoCoins } from '../assets/assets'
import Slider from 'react-slick'

const Features = () => {
  var settings = {
    dots: false,
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    speed: 3000,
    delay: 5,
    autoplaySpeed: 4500,
    cssEase: "linear",
    arrows: false,
  }
  return (
    <div id='features' className='pt-14 md:px-24'>
      <div className='text-white text-center py-4'>
        <SubHeading mainText='Featured ' highlightText='crypto coins' />
        <h2 className='text-5xl py-3 font-semibold tracking-wide'>Top crypto coins updates</h2>
      </div>
      <div className="mx-[-16px]">
        <Slider {...settings}>
          {cryptoCoins.map((crypto, index) => (
            <div key={index} className='px-4'>
              <div className='py-5 px-6 rounded-xl bg-[#0d121c] text-white text-center flex flex-col gap-2'>
                <div className='w-14 h-14 p-3 rounded-full mx-auto bg-[#021232]'>
                  <img src={crypto.imgUrl} alt="" className='w-full h-full' />
                </div>
                <h6 className='text-xs font-bold'>{crypto.coinName} <span className='font-medium inline pl-2'>{crypto.currency}</span></h6>
                <h4 className='font-bold text-xl'>{crypto.price}</h4>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  )
}

export default Features
