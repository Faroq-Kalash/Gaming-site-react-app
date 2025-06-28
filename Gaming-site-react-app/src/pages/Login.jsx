import { useState } from "react";
import './Login.css'
import { useNavigate } from "react-router-dom";
import crow from '../assets/crow.png'
import gold from '../assets/gold.png'


function Login() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();


  return (

    <div className="login-page"
    style={{backgroundImage: `url(${gold})`}}>
      <div className="overlay">
        <form className="LogIn-container">
          <h2>Sign In</h2>
        <input type="email" placeholder="Enter Email" required  className="user-box"/>
        <input type="password" placeholder="Enter Password" required className="user-box"/>
        <input type="submit" value={"Sign In"} className="x"/>
        <div>
        <button onClick={() => navigate('/Recovery')} className="forgot">Forgot password?</button>
</div>
        <div className="checkbox">
        <span  className="remember">Remember me</span> <input type="checkbox"></input></div>
        <div className="signUp">
        <span>Not a member?
        <button  onClick={() => navigate('/SignUp')}>SignUp</button>
        </span>
        </div>
        </form>
        </div>
  </div>
  );
}

export default Login;
