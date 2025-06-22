import './Navbar.css'
import {useState} from 'react'
import {Fade as Hamburger} from 'hamburger-react'
import Login from './Login.jsx'


const Navbar = () => {
    const [hamburgerOpen, setHamburgerOpen] = useState(false);

    return(
        <header>
            <nav className="navbar">
               <h1 className='title'>The Foundry</h1>

         {/* Desktop Navigation (Hidden on mobile) */}
                {/*<ul className="nav-links">*/}
                <ul className='nav-elmnt'>
                    <li><a href = '#'>Home</a></li>
                    <li><a href = '#'>Marketplace</a></li>
                    <li><a href = '#'>Discounts</a></li>
                    <li><a href = '#'>Reviews</a></li>
                    <li><a href = '#'>Spotlight</a></li>
                    <li><a href = '#'>Hot Listings</a></li>
                    <li><a href = '#'>The Brotherhood</a></li>
                    <li><a href = '#'>News</a></li>
                </ul>

                {/* Mobile Hamburger hidden on desktop*/}
                <div className='hamburger'>
                   <Hamburger toggled={hamburgerOpen} toggle={setHamburgerOpen} />
                </div>
                {/*<div className='Login-button'>*/}
                <div className='Login-button'>
                    <Login/>
                </div>

                
                {/* Mobile menu only shows when isOpen is true*/}
               
                <div className={`mobile-menu ${hamburgerOpen ? 'open' : ''}`}>
                    <ul>
                    <li><a href = '#'>Home</a></li>
                    <li><a href = '#'>Marketplace</a></li>
                    <li><a href = '#'>Discounts</a></li>
                    <li><a href = '#'>Reviews</a></li>
                    <li><a href = '#'>Spotlight</a></li>
                    <li><a href = '#'>Hot Listings</a></li>
                    <li><a href = '#'>The Brotherhood</a></li>
                    <li><a href = '#'>News</a></li>   
                    </ul>
                </div>
               
                
            </nav>
        </header>
    );
}

export default Navbar