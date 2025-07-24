import './Navbar.css'
import {useState} from 'react'
import {Fade as Hamburger} from 'hamburger-react'
import { useNavigate } from 'react-router-dom'
import avtr from './assets/avtr.png'



const Navbar = () => {
    const [hamburgerOpen, setHamburgerOpen] = useState(false);
    const navigate = useNavigate();

    return(
        <header className='parent'>
            <nav className="navbar">
            <h1 className='title' id='title'>The Foundry</h1>

             {/* Desktop Navigation (Hidden on mobile) */}
                {/*<ul className="nav-links">*/}
                <ul className='nav-elmnt'>
                    <li><button className='nav-btn' onClick={() => navigate('/Home')}>Home</button></li>
                    <li><button className='nav-btn' onClick={() => navigate('/Discounts')}>Discounts</button></li>
                    <li><button className='nav-btn' onClick={() => navigate('/Reviews')}>Reviews</button></li>
                    <li><button className='nav-btn' onClick={() => navigate('/Spotlight')}>Spotlight</button></li>
                    <li><button className='nav-btn' onClick={() => navigate('/HotListings')}>Hot Listings</button></li>
                    <li><button className='nav-btn' onClick={() => navigate('/Marketplace')}>Marketplace</button></li>
                    <li><button className='nav-btn' onClick={() => navigate('/TheBrotherhood')}>The Brotherhood</button></li>
                    <li><button className='nav-btn' onClick={() => navigate('/News')}>News</button></li>   
                    <li><button className='nav-btn' onClick={() => navigate('/login')}><img src={avtr} className='login-img'></img></button></li>
                </ul>

                {/* Mobile Hamburger hidden on desktop*/}
                <div className='hamburger'>
                   <Hamburger toggled={hamburgerOpen} toggle={setHamburgerOpen} />
                </div>
           
                {/* Mobile menu only shows when isOpen is true*/}

                <div className={`mobile-menu ${hamburgerOpen ? 'open' : ''}`}>
                    <ul>
                    <li><button className='nav-btn' onClick={() => navigate('/Home')}>Home</button></li>
                    <li><button className='nav-btn' onClick={() => navigate('/Discounts')}>Discounts</button></li>
                    <li><button className='nav-btn' onClick={() => navigate('/Reviews')}>Reviews</button></li>
                    <li><button className='nav-btn' onClick={() => navigate('/Spotlight')}>Spotlight</button></li>
                    <li><button className='nav-btn' onClick={() => navigate('/HotListings')}>Hot Listings</button></li>
                    <li><button className='nav-btn' onClick={() => navigate('/Marketplace')}>Marketplace</button></li>
                    <li><button className='nav-btn' onClick={() => navigate('/TheBrotherhood')}>The Brotherhood</button></li>
                    <li><button className='nav-btn' onClick={() => navigate('/News')}>News</button></li>   
                    <li><button className='nav-btn' onClick={() => navigate('/login')}><img src={avtr} className='login-img'></img></button></li>  
                    </ul>
                </div>
               
            </nav>
        </header>
    );
}

export default Navbar