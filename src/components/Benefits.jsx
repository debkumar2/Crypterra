import React from 'react'
import SubHeading from './SubHeading'
import assets from '../assets/assets'
import solutionIconOne from '../assets/solution-icon-1.svg';
import solutionIconTwo from '../assets/solution-icon-2.svg';
import solutionIconThree from '../assets/solution-icon-3.svg';
import solutionIconFour from '../assets/solution-icon-4.svg';

const Benefits = () => {
  return (
    <div className='md:pt-40'>
      <div className='text-center text-white mb-20'>
        <SubHeading mainText='We deliver' highlightText='best solution' />
        <h2 className='text-5xl py-3 tracking-wide font-medium lg:w-4/6 mx-auto'>One application with multiple options to give you freedom of buying & selling</h2>
      </div>
      <div className="md:block relative">
        <div className="mx-auto max-w-4/6">
          <img src={assets.imageTwo} alt="" className='w-full h-full' />
        </div>
        <div className="absolute top-44 left-32 flex flex-row items-center gap-4 text-white">
          <div className='text-right max-w-[180px]'>
          <h4 className='font-medium text-2xl pb-3'>Planning</h4>
          <p className='text-md text-white/80 leading-6'>Map the crypto projects scope with framer template</p>
          </div>
          <div className="icon w-20 h-20 bg-[#1b2a29] backdrop-blur-xs rounded-full flex items-center justify-center p-6">
            <img src={solutionIconOne} alt="" className='w-full h-full'/>
          </div>
        </div>
        <div className="absolute top-44 right-32 flex flex-row-reverse items-center gap-4 text-white">
          <div className='text-left max-w-[180px]'>
          <h4 className='font-medium text-2xl pb-3'>Refinement</h4>
          <p className='text-md text-white/80 leading-6'>Refine & improve your crypto landing page</p>
          </div>
          <div className="icon w-20 h-20 bg-[#1b2a29] backdrop-blur-xs rounded-full flex items-center justify-center p-6">
            <img src={solutionIconTwo} alt="" className='w-full h-full'/>
          </div>
        </div>
        <div className="absolute bottom-44 right-32 flex flex-row-reverse items-center gap-4 text-white">
          <div className='text-left max-w-[180px]'>
          <h4 className='font-medium text-2xl pb-3'>Support</h4>
          <p className='text-md text-white/80 leading-6'>Deploy product live and ensure expert support</p>
          </div>
          <div className="icon w-20 h-20 bg-[#1b2a29] backdrop-blur-xs rounded-full flex items-center justify-center p-6">
            <img src={solutionIconTwo} alt="" className='w-full h-full'/>
          </div>
        </div>
        <div className="absolute bottom-44 left-32 flex flex-row items-center gap-4 text-white">
          <div className='text-right max-w-[180px]'>
          <h4 className='font-medium text-2xl pb-3'>Prototype</h4>
          <p className='text-md text-white/80 leading-6'>Build crypto website test for your product</p>
          </div>
          <div className="icon w-20 h-20 bg-[#1b2a29] backdrop-blur-xs rounded-full flex items-center justify-center p-6">
            <img src={solutionIconThree} alt="" className='w-full h-full'/>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Benefits
