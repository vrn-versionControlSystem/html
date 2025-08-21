import React from 'react'
import { NavLink } from 'react-router-dom'
import logo from 'e:/5Techg Lab LLP/project/varad/vite-project/public/logo.jpg'
import './Home.css'
import Common from '../common/Common.jsx'

const Home = () => {
  return (
    <>
      <Common 

      name='Grow your business with'
      imgsrc={logo}
      visit='/services'
      btname='Get Started'
      />


    
     
    </>
  )
}

export default Home
