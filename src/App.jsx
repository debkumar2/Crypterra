import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Features from './components/Features'
import Benefits from './components/Benefits'
import Services from './components/Services'
import Crypto from './components/Crypto'
import Faq from './components/Faq'
import Banner from './components/Banner'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import WhyChoose from './components/WhyChoose'
import ScrollToTop from './components/ScrollToTop'
import Footer from './components/Footer'
import UseCrypterra from './components/UseCrypterra'
const App = () => {
  return (
    <div className='relative bg-[#000510]'>
      <Navbar />
      <Banner />
      <Features />
      <WhyChoose/>
      <Benefits/>
      <Services/>
      <Crypto/>
      <ScrollToTop/>
      <UseCrypterra/>
      {/* <Faq/> */}
      <Footer/>
    </div>
  )
}

export default App
