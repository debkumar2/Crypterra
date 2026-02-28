import React from 'react'
import SubHeading from './SubHeading'

const Faq = () => {
  return (
    <div className='md:px-24 pt-20'>
      <div className='text-center'>
        <SubHeading mainText='Popular ' highlightText='questions' />
        <h2 className='text-5xl py-3 tracking-wide font-medium text-white'>Learn more about Cryptoterra</h2>
        <p className='text-lg text-white/80'>We accept 100+ cryptocurrencies around the world</p>
      </div>
    </div>
  )
}

export default Faq
