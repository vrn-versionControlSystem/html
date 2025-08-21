import './App.css';
import image from './assets/logo1.jpg';
import Footers from './components/footers/Footers.jsx';
import Navbars from './components/navbars/Navbars.jsx';
import About from './pages/about/About.jsx';
import Contact from './pages/contact/Contact.jsx';
import Home from './pages/home/Home.jsx';
import Service from './pages/services/Service.jsx';
import {Route, Routes} from 'react-router-dom';


function App() {


  return (
   <>

    <Navbars />
      <Routes>
        
        <Route exact path='/' element={<Home />} />
        <Route exact  path='/*' element={<Home />} />
        <Route exact  path='/about' element={<About />} />
        <Route exact  path='/services' element={<Service />} />
        <Route exact  path='/contact' element={<Contact />} />
          
      </Routes>
     <Footers />

   </>
  )
}

export default App
