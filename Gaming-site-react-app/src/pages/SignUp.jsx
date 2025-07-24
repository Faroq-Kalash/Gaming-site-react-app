import React from 'react'
import './SignUp.css'
import warhammer from '../assets/warhammer.png'
import crow from '../assets/crow.png'
import Oath from '../assets/Oath.png'
import gold from '../assets/gold.png'
import { useState } from 'react'

const SignUp = () => {
  const [errorMessage, setErrorMessage] = useState("");
  const [showError, setShowError] = useState(false);

  function validatePass(e){
    const password = document.getElementById('password').value;
    const digitCount = (password.match(/\d/g) || []).length;

    if (digitCount < 2) {
      e.preventDefault();
      setErrorMessage("Password must contain at least two numbers");
      setShowError(true);

      setTimeout(function() {
        setErrorMessage("");
        setShowError(false);
      }, 5000);

      return false;
    }
    setErrorMessage("");
    setShowError(false)
    return true;
  }

  return (
<div className='page'
style={{ backgroundImage: `url(${gold})`}}>

  <div className='overlay'>
    <form className='container' onSubmit={validatePass}>
        <h2>Sign Up</h2>
        <input type='email' placeholder='Enter Email' required />
        <div className='password-error'>
        <input type='password' placeholder='Enter Password' required minLength={8}  id='password' />
         <span className={`error-inline ${showError ? 'visible' : ''}`}>{errorMessage}</span>
        </div>
        <input type='text' placeholder='Enter Username'  required minLength={8}  />
        <input type='submit' className='submit' value='Sign Up' />
        </form>
     </div>
    </div>
   
  )
}

export default SignUp