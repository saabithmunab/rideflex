import React from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/Hero'
import FeaturedSection from '../components/FeaturedSection'
import Testimonial from '../components/Testimonial'
import Newsletter from '../components/Newsletter'



const Home = () => {
  console.log(useLocation().pathname)
  console.log("home")
  

  return (
    <div>
      <Hero />
      <FeaturedSection />
      <Testimonial />
      <Newsletter />
      
      
    </div>
  )
}

export default Home
