import React, { useState, useContext, useEffect } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../Context/StoreContext'
import { useNavigate } from 'react-router-dom'

export const LoginPopup = ({ setShowLogin }) => {
  const {
    user,
    setUser,
    redirectAfterLogin,
    setRedirectAfterLogin
  } = useContext(StoreContext)

  const navigate = useNavigate()

  useEffect(() => {
    if (user && redirectAfterLogin) {
      navigate(redirectAfterLogin)
      setRedirectAfterLogin(null)
    }
  }, [user])

  const [currState, setCurrState] = useState("Login")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    setError("")

    if (currState === "SignUp") {
      const newUser = { name, email, password }
      localStorage.setItem("user", JSON.stringify(newUser))
      alert("Signup successful! Please login now.")
      setCurrState("Login")
      setName("")
      setEmail("")
      setPassword("")
    } else if (currState === "Login") {
      const savedUser = JSON.parse(localStorage.getItem("user"))
      if (!savedUser) {
        setError("No account found. Please SignUp first.")
        return
      }
      if (savedUser.email === email && savedUser.password === password) {
        alert("Login successful 🎉")
        setUser(savedUser) 
        setShowLogin(false)
      } else {
        setError("Invalid email or password.")
      }
    }
  }

  return (
    <div className='login-popup'>
      <form className='login-popup-container' onSubmit={handleSubmit}>
        <div className='login-popup-header'>
          <h2>{currState}</h2>
          <img
            src={assets.cross_icon}
            alt="Close"
            className='close-icon'
            onClick={() => setShowLogin(false)}
          />
        </div>

        <div className='login-popup-inputs'>
          {currState === "SignUp" && (
            <input
              type="text"
              placeholder='Name'
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}
          <input
            type="email"
            placeholder='Email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder='Password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && <p className="error-text">{error}</p>}

        <button type='submit' className='login-btn'>
          {currState}
        </button>

        <p className='switch-text'>
          {currState === "Login" ? (
            <>Don't have an account? <span onClick={() => setCurrState("SignUp")}>SignUp</span></>
          ) : (
            <>Already have an account? <span onClick={() => setCurrState("Login")}>Login</span></>
          )}
        </p>
      </form>
    </div>
  )
}
