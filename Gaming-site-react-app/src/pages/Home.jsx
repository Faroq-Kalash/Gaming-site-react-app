import React from 'react'
import skully from '../assets/skully.png'
import './Home.css'
import Games from './Games.jsx' 
import ladyMaria from '../assets/ladyMaria.png'
import DeadSpace from '../assets/DeadSpace.png'
import ERNR from '../assets/ERNR.png'
import Warframe from '../assets/Warframe.png'
import FalloutNV from '../assets/FalloutNV.png'
import PD2 from '../assets/PD2.png'
import expedition33 from '../assets/expedition33.png'
import zzz from '../assets/zzz.png'
import {useState, useEffect} from 'react'

const Home = () => {
    const games = [{
            id:1,
            title:"Bloodborne",
            price:20,
            platforms:["PC (Emulated)" ," and ", "Playstation"],
            discount:0.2,
            image: ladyMaria
    },
    {     id:2,
          title:"Dead Space Remake",
            price:59.99,
            platforms:["PC", ", ", "Xbox Series X/S", ", ", "PlayStation 5"],
            discount:20,
            image:DeadSpace
    },
    {       id:3,
            title:"Elder Ring Nightreign",
            price:39.99,
            platforms:["PC", ", ", "Xbox Series X/S", ", ", "PlayStation 5", ", ", "Switch"],
            discount:0,
            image:ERNR
    },
    { id:4,
      title:"Wraframe",
      price:0.00,
      platforms:["PC", ", ", "Xbox Series X/S", ", ", "PlayStation 5", ", ", "Switch"],
      image:Warframe,
      discount:0
    },
    { id:5,
      title:"Payday 2",
      price:4.99,
      platforms:["PC", ", ", "Xbox Series X/S", ", ", "PlayStation 5", ", ", "Switch"],
      discount:0,
      image:PD2
    },
    { id:6,
      title:"Fallout New Vegas",
      price:19.99,
      platforms:["PC", ", ", "Xbox Series X/S", ", ", "PlayStation 5", ", ", "Switch"],
      discount:0,
      image:FalloutNV
    },
    { id:7,
      title:"Expedition 33",
      price:49.99,
      platforms:["PC", ", ", "Xbox Series X/S", ", ", "PlayStation 5", ", ", "Switch"],
      discount:0.2,
      image:expedition33
    },
    { id:8,
      title:"Zenless Zone Zero",
      price:0,
      platforms:["PC", ", ", "Xbox Series X/S", ", ", "PlayStation 5", ", ", "Switch"],
      discount:0,
      image:zzz
    },
    { id:9,
      title:"Genshin Impact",
      price:0,
      platforms:["PC", ", ", "Xbox Series X/S", ", ", "PlayStation 5", ", ", "Switch"],
      discount:0,
      image:""
    },
    { id:10,
      title:"Valorant",
      price:0,
      discount:0,
      platforms:["PC", ", ", "Xbox Series X/S", ", ", "PlayStation 5", ", ", "Switch"],
      image:""
    },
    { id:11,
      title:"Counter Strike 2",
      price:0,
      discount:0,
      platforms:["PC", ", ", "Xbox Series X/S", ", ", "PlayStation 5", ", ", "Switch"],
      image:""
    }
    
    ];

  const discoutnedGame = games.filter(game => game.discount > 0);
  const regularGame = games.filter(game => game.discount === 0 && game.price > 0);
  const freeGame = games.filter(game => game.price === 0 && game.discount === 0);


  const [wishlist, setWishlist] = useState([]);

  function toggleWishlist(id) {
    setWishlist(prev => {
      return prev.includes(id) 
      ? prev.filter(gid => gid !== id) // remove if the id exists in the wishlisted games array
      : [...prev, id] // add if does not exist
    });
}
 useEffect(() => {
  console.log("Current wishlist:", wishlist);
}, [wishlist]);

  return (
    <div className='Home-page' id='Home-page'>

            <div className='background-wrapper'>
              <div className='picture' style={{backgroundImage: `url(${skully})`}} />
              <div className='dark-overlay' />
            </div>
            
            <div className='discounted'>
              <h2>Discounted Games</h2>
              <div className='discounted-games'>
              {discoutnedGame.map(game => <Games key={game.id} {...game} isWishListed={wishlist.includes(game.id)} toggleWishlist={toggleWishlist} />)}
              </div>
            </div>

            <div className='regular'>
              <h2>Great Games</h2>
              <div className='regular-games'>
              {regularGame.map(game => <Games key={game.id} {...game} isWishListed={wishlist.includes(game.id)} toggleWishlist={toggleWishlist} /> )} 
              </div>
            </div>
            

            <div className='free'>
              <h2>Free Games</h2>
              <div className="free-games">
              {freeGame.map(game => <Games key={game.id} {...game} isWishListed={wishlist.includes(game.id)} toggleWishlist={toggleWishlist} />)}
              </div>
            </div>

            <div className='wishListedGames'>
              <h2>Wishlist</h2>
              <div>
                {games.filter(game => wishlist.includes(game.id))
                .map(game=> (
                  <li key={game.id}>{game.title}</li>
                ))
                }
              </div>
            </div>

    </div>
  )
}

export default Home