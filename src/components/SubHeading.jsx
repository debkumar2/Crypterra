import React from 'react'

const SubHeading = ({ mainText, highlightText }) => {
    return (
        <>
            <p className='text-white font-semibold'>{mainText} <span className='text-[#99e39e]'>{highlightText}</span></p>
        </>
    )
}

export default SubHeading