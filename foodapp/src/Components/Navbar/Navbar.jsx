import React, { useContext } from 'react'
import logo from '../../assets/logo.png'
import cart from '../../assets/basket_icon.png'
import search from '../../assets/search_icon.png'
import './Navbar.css'
import { Link } from 'react-router-dom'
import { StoreContext } from '../../Context/StoreContext'
const Navbar = ({setShowLogin}) => {
  const { GetTotalCount } = useContext(StoreContext);
  const itemCount = GetTotalCount();
    return (
    <div className='nanbar'>
        <div className='left'>
            <Link to={"/"}><img onClick={()=>setShowLogin(false)} src={logo} alt=""/></Link>
        </div>
        <div className='center' >
            <span>Home</span>
            <span>Menu</span>
            <span>Contact Us</span>
        </div>
        <div className='right' style={{"display":"flex","gap":"30px"}}>
<Link to="/cart" className="cart-icon-container">
  <img src={cart} alt="Cart" />
  {itemCount > 0 && <span className="cart-count">{itemCount}</span>}
</Link>
            <button onClick={()=>setShowLogin(true)}>Signup</button>
        </div>
    </div>
  )
}

export default Navbar