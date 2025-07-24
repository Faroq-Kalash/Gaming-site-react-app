import Navbar from './Navbar.jsx'

import Footer from './Footer.jsx'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login'
import Home from './pages/Home.jsx'
import Spotlight from './pages/Spotlight.jsx';
import Marketplace from './pages/Marketplace.jsx'
import Discounts from './pages/Discounts.jsx'
import Reviews from './pages/Reviews.jsx'
import HotListings from './pages/HotListings.jsx'
import TheBrotherhood from './pages/TheBrotherhood.jsx'
import News from './pages/News.jsx'
import SignUp from './pages/SignUp.jsx';
import Recovery from './pages/Recovery.jsx'

function App() {
 
    return(
      <> 
      <Router>
      <Navbar/>
      <Routes>
      <Route path='/' element = {<Home />}></Route>
      <Route path ='/Home' element = {<Home />}></Route>
      <Route path ='/login' element = {<Login />}></Route>
      <Route path='/Marketplace' element = {<Marketplace />}></Route>
      <Route path='/Discounts' element = {<Discounts />}></Route>
      <Route path='/Reviews' element = {<Reviews />}></Route>
      <Route path='/Spotlight' element = {<Spotlight />}></Route>
      <Route path='/HotListings' element = {<HotListings />}></Route>
      <Route path='/TheBrotherhood' element = {<TheBrotherhood />}></Route>
      <Route path='/News' element = {<News />}></Route>
      <Route path='/SignUp' element = {<SignUp />}></Route>
      <Route path='/Recovery' element = {<Recovery />}></Route>
      </Routes>
      <Footer/>
      </Router>
      </>
    );
}

export default App
