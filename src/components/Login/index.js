import {useNavigate} from 'react-router-dom'
import './index.css'

const Login = () => {
   const navigate = useNavigate() 

   const onLogin = () =>{
      navigate('/home')
   }
    return (
  <div className="app-container">
    <div className="login-card">
      <h1 className="heading">
        Signin to your
        <br />
        PopX account
      </h1>

      <p className="description">
        Lorem ipsum dolor sit amet,
        <br />
        consectetur adipiscing elit,
      </p>

      <div className="input-container">
        <label htmlFor="email" className="label">
          Email Address
        </label>
        <input
          id="email"
          type="email"
          className="input"
          placeholder="Enter email address"
        />
      </div>

      <div className="input-container">
        <label htmlFor="password" className="label">
          Password
        </label>
        <input
          id="password"
          type="password"
          className="input"
          placeholder="Enter password"
        />
      </div>

      <button type="button" onClick={onLogin} className="login-btn">
        Login
      </button>
    </div>
  </div>
)
}

export default Login