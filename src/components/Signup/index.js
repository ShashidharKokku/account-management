import {useNavigate} from 'react-router-dom'
import {useState} from 'react'
import './index.css'

const Signup = () => {
  const [agency, setAgency] = useState('yes')
  const navigate = useNavigate()
  const createAccount = () =>{
    navigate('/login')
  }

  return (
    <div className="app-container">
      <div className="signup-card">
        <h1 className="heading">
          Create your
          <br />
          PopX account
        </h1>

        <div className="input-container">
          <label htmlFor="name" className="label">
            Full Name<span className="required">*</span>
          </label>
          <input
            id="name"
            type="text"
            className="input"
            placeholder="Marry Doe"
          />
        </div>

        <div className="input-container">
          <label htmlFor="phone" className="label">
            Phone number<span className="required">*</span>
          </label>
          <input
            id="phone"
            type="text"
            className="input"
            placeholder="Marry Doe"
          />
        </div>

        <div className="input-container">
          <label htmlFor="email" className="label">
            Email address<span className="required">*</span>
          </label>
          <input
            id="email"
            type="email"
            className="input"
            placeholder="Marry Doe"
          />
        </div>

        <div className="input-container">
          <label htmlFor="password" className="label">
            Password <span className="required">*</span>
          </label>
          <input
            id="password"
            type="password"
            className="input"
            placeholder="Marry Doe"
          />
        </div>

        <div className="input-container">
          <label htmlFor="company" className="label">
            Company name
          </label>
          <input
            id="company"
            type="text"
            className="input"
            placeholder="Marry Doe"
          />
        </div>

        <div className="agency-container">
          <p className="agency-question">
            Are you an Agency?<span className="required">*</span>
          </p>

          <div className="radio-group">
            <label className="radio-label">
              <input
                type="radio"
                name="agency"
                checked={agency === 'yes'}
                onChange={() => setAgency('yes')}
              />
              Yes
            </label>

            <label className="radio-label">
              <input
                type="radio"
                name="agency"
                checked={agency === 'no'}
                onChange={() => setAgency('no')}
              />
              No
            </label>
          </div>
        </div>

        <button type="button" onClick={createAccount} className="create-btn">
          Create Account
        </button>
      </div>
    </div>
  )
}

export default Signup