import React from 'react'
import { NavLink } from 'react-router-dom'
import about from 'e:/5Techg Lab LLP/project/varad/vite-project/src/assets/about.jpg'
import './About.css';
import Common from '../common/Common.jsx';


const About = () => {
  return (
   <>
        <Common 
          name='Welcome to About Page'
          imgsrc={about}
                visit='/services'
                btname='Contact us'

        />


    
     
    </>
  )
}

export default About
