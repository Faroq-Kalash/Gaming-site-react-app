import React from 'react'
import './Recovery.css'
import crow from '../assets/crow.png'
import gold from '../assets/gold.png'


const Recovery = () => {
  return (
    <div className='recovery-page'  style={{backgroundImage: `url(${gold})`}}>
      <div className='overlay'>
        <form className='recovery'>
          <h2>Recovery</h2>
          <input type='email' placeholder='Enter Email' required />
          <input type='submit' value={'Submit'} className='recovery-btn'/>
        </form>
        </div>
    </div>
  )
}

export default Recovery