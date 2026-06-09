import {useNavigate} from 'react-router-dom'
import './index.css'

const Welcome = () => {
    const navigate = useNavigate()
    const createAcc = () =>{
      navigate('/signup')
    }
    const goLogin = () =>{
        navigate('/login')
    }

    return(
  <div className="app-container">
    <div className="content-container">
      <div className="bottom-section">
        <h1 className="heading">Welcome to PopX</h1>
        <p className="description">
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <button type="button" onClick={createAcc} className="create-account-btn">
          Create Account
        </button>

        <button type="button" onClick={goLogin} className="login-btn">
          Already Registered? Login
        </button>
      </div>
    </div>
  </div>
    )
}

export default Welcome