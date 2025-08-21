import './Navbars.css'
import Dropdown from 'react-bootstrap/Dropdown';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import logo from 'e:/5Techg Lab LLP/project/varad/vite-project/src/assets/logo1.jpg';
import { NavLink } from 'react-router-dom';


function Navbars() {
  return (
    <>
      <div className='container-fluid'>
<div className='row'>
<div className='col'>

<Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <NavLink to="/" className="navbar-brand d-flex align-items-center">
        
        <img src={logo} alt='logo' style={{width:'60px', height:'50px' }} />
        <b className="ms-2">Varad Vinayak  </b>
        
       </NavLink>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <NavLink to="/"  className={({ isActive }) =>
                      isActive ? "nav-link active-link" : "nav-link"
                    }>Home</NavLink>

            <NavDropdown title="Services" id="basic-nav-dropdown" >
              <NavDropdown.Item to="/services" as={NavLink}>Services 1</NavDropdown.Item>
              <NavDropdown.Item to="/services1" as={NavLink}>Services 2</NavDropdown.Item>
              <NavDropdown.Item to="/services2" as={NavLink}>Services 3</NavDropdown.Item>
              <NavDropdown.Item to="/services3" as={NavLink}>Services 4</NavDropdown.Item>
            </NavDropdown>
            <NavLink to="/about"  className={({ isActive }) =>
                      isActive ? "nav-link active-link" : "nav-link"
                    } >About</NavLink>
            <NavLink to="/contact"  className={({ isActive }) =>
                      isActive ? "nav-link active-link" : "nav-link"
                    } >Contact us</NavLink>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>




</div>
</div>
      </div>


       

    </>
  );
}

export default Navbars;