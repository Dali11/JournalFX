import About from '@/components/About'
import ContactUs from '@/components/ContactUs'
import Home from '@/components/Home'
import React from 'react'

const HomePage = () => {
  return (
    <div className='text-white sm:mx-16 sm:text-start text-center  '>

      {/* HOMEPAGE */}
      <section id='home'>
        <Home />
      </section>

      {/* ABOUT PAGE */}
      <section id='about'>
        <About />
      </section>

      {/* CONTACT US */}
      <section id='contact'>
        <ContactUs />
      </section>
    </div>
  )
}

export default HomePage