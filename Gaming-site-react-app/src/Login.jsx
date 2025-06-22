import './Login.css';
import avtr from './assets/avtr.png';
import email_icon from './assets/email_icon.png';
import password from './assets/password.png';
import {useState} from 'react';

const Login = () => {
    const [loginVisible, setLoginVisible] = useState(false)
    const toggleLogin = () => {
        setLoginVisible(!loginVisible);
    };

    return(

        <div className='login-container'>
            <button className='login-tgl-btn' onClick={toggleLogin}><img src={avtr}></img>
                {loginVisible ? '' : ''}
            </button>
        
        {loginVisible &&(
        <div className='containter'>
            <div className="input-box">
                <input type='text' placeholder='Enter Username' required/>
            </div>
            <div className="input-box">
                <input type='password' placeholder='Enter Password' required/>
            </div>
            <div className="remember-forget">
                <label><input type='checkbox'/>Remember me</label>
                <a href='#'>Forgot password?</a>
            </div>

            <button type='submit'>Login</button>

            <div className="register">
                <p>Don't have an account?<a href='#'>Click here!</a></p>
            </div>

            
    </div>
        )}
    </div>
    )
    }

export default Login