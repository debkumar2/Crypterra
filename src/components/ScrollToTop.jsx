import React from 'react'
import { RiArrowUpSLine } from 'react-icons/ri'

const ScrollToTop = () => {
    return (
        <div className='w-10 h-10 rounded-xl fixed bottom-8 right-8 bg-[#102c46] p-2 flex items-center justify-center'>
            <RiArrowUpSLine color='#fff' fontSize={'24px'}/>
        </div>
    )
}

export default ScrollToTop
