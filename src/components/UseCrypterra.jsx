import React from 'react'
import SubHeading from './SubHeading'
import sectionBg from '../assets/bg.png';
import perkOne from '../assets/peak-icon-1.svg';
import perkTwo from '../assets/peak-icon-2.svg';
import perkThree from '../assets/peak-icon-3.svg';
const UseCrypterra = () => {
    return (
        <div className='md:px-24 pb-20'>
            <div className='text-center'>
                <SubHeading mainText='Always By' highlightText=' your side' />
                <h2 className='text-5xl py-3 tracking-wide font-medium text-white'>Be the first to use our Crypterra!</h2>
            </div>
            <div
                className="border border-[#ffffff19] rounded-xl bg-bottom bg-no-repeat"
                style={{ backgroundImage: `url(${sectionBg})` }}
            >
                <div className="grid grid-cols-3 gap-8">
                    <div className="flex flex-col items-center px-16 py-20 gap-4">
                        <div className="w-16 h-16 backdrop-blur-xs rounded-full p-4 bg-[#334c42]">
                            <img src={perkOne} alt="" />
                        </div>
                        <span className='text-sm text-white'>24/7 Support</span>
                        <p className='text-center text-xs font-medium text-white/80'>Need help? Get your requests solved quickly via support team.</p>
                    </div>
                    <div className="flex flex-col items-center px-16 py-20 gap-4">
                        <div className="w-16 h-16 backdrop-blur-xs rounded-full p-4 bg-[#334c42]">
                            <img src={perkTwo} alt="" />
                        </div>
                        <span className='text-sm text-white'>Community</span>
                        <p className='text-center text-xs font-medium text-white/80'>Join the conversations on our worldwide OKEx communities</p>
                    </div>
                    <div className="flex flex-col items-center px-16 py-20 gap-4">
                        <div className="w-16 h-16 backdrop-blur-xs rounded-full p-4 bg-[#334c42]">
                            <img src={perkThree} alt="" />
                        </div>
                        <span className='text-sm text-white'>Academy</span>
                        <p className='text-center text-xs font-medium text-white/80'>Learn blockchain and
                            crypto for free.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UseCrypterra
