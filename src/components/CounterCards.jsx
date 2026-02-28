import React from 'react'
import { counterValue } from '../assets/assets'

const CounterCards = () => {
    return (
        <div className='grid lg:grid-cols-4 gap-8'>
            {counterValue.map((val, index) => (
                <div key={index} className="md:px-8 md:py-10 text-center bg-[#0d121c] border border-[#ffffff19] rounded-xl duration-300 hover:border-[#99e39e60] hover:scale-[103%]">
                    <h3 className='text-[#99e39e] text-md text-3xl font-black pb-3'>{val.value}</h3>
                    <p className='text-sm text-white/80'>{val.paragraph}</p>
                </div>
            ))}
        </div>
    )
}

export default CounterCards
