import React from 'react'
import logo from '../assets/logo.svg'
import { FaFacebookF, FaInstagram } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import playStore from '../assets/app-store.svg';
import appStore from '../assets/app-store(1).svg';

const Footer = () => {
    return (
        <div className='md:px-24 lg:py-16 bg-[#080f19] grid grid-cols-12 lg:gap-20'>
            <div className="col-span-4">
                <a href="">
                    <img src={logo} alt="" className='w-40 sm:w-48' />
                </a>
                <p className='text-lg text-white/80 py-8'>Transform your crypto business with Crypgo Framer, a template for startups and blockchain services.</p>
                <div className="flex gap-4">
                    <FaFacebookF fontSize={'24px'} color='#fff'/>
                    <FaInstagram fontSize={'24px'} color='#fff'/>
                    <FaXTwitter fontSize={'24px'} color='#fff'/>
                </div>
            </div>
            <div className="col-span-2 text-white">
                <h6 className='text-lg font-semibold mb-6'>Links</h6>
                <ul className='flex gap-4 flex-col'>
                    <li>Features</li>
                    <li>Benefits</li>
                    <li>Services</li>
                    <li>Why Crypgo</li>
                    <li>FAQs</li>
                </ul>
            </div>
            <div className="col-span-2 text-white">
                <h6 className='text-lg font-semibold mb-6'>Other Pages</h6>
                <ul className='flex gap-4 flex-col'>
                    <li>Terms</li>
                    <li>Disclosures</li>
                    <li>Latest News</li>
                    <li>Documentation</li>
                </ul>
            </div>
            <div className="col-span-3 text-white">
                <h6 className='text-lg font-semibold mb-6'>Download app</h6>
                <div className='flex gap-4 items-center'>
                <a href="">
                    <img src={playStore} alt="" />
                </a>
                <a href="">
                    <img src={appStore} alt="" />
                </a>
                </div>
            </div>

        </div>
    )
}

export default Footer
