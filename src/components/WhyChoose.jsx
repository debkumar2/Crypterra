import React from 'react'
import SubHeading from './SubHeading'
import assets, { chooseUse } from '../assets/assets'
import CounterCards from './CounterCards'

const WhyChoose = () => {
    return (
        <div className='md:px-24 pt-24'>
            <div className="grid grid-cols-12">
                <div className='col-span-12 lg:col-span-7'>
                    <div className="text-white">
                        <SubHeading mainText='Why choose ' highlightText='crypto' />
                        <h2 className='text-5xl py-3 tracking-wide font-medium lg:w-[88%]'>Features of the crypto framer mobile application</h2>
                    </div>
                    <div className='grid grid-cols-2 gap-7 text-white mt-6'>
                        {chooseUse.map((item, index) => (
                            <div className='flex items-center gap-4' key={index}>
                                <div className="flex items-center justify-center shrink-0 bg-[#172626] h-11 w-11 p-2 rounded-full">
                                    <img src={item.imgUrl} alt="" className='mx-auto' />
                                </div>
                                <p>{item.heading}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className='col-span-12 lg:col-span-5'>
                    <img src={assets.imageFour} alt="" className='w-full' />
                </div>
            </div>
            <div className='pt-20'>
                <CounterCards/>
            </div>
        </div>
    )
}

export default WhyChoose
