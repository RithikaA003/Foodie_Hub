import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar/Navbar'
import {Routes,Route} from 'react-router-dom'
import Home from './Pages/Home/Home'
import PlaceOrder from './Pages/PlaceOrder/PlaceOrder'
import Cart from './Pages/Cart/Cart'
import { LoginPopup } from './Components/LoginPopup/LoginPopup'
import OrderDetails from './Pages/OrderDetails/OrderDetails'
function App() {

const [ShowLogin, setShowLogin] = useState(false)
  return (
    <div className='app'>
     {ShowLogin? <LoginPopup setShowLogin={setShowLogin}/>:<>
        
     </>}
     <Navbar setShowLogin={setShowLogin}/>
    <Routes>
    <Route path='/' element={<Home/>}/>
    {/* <Route path='/cart' element={<Cart/>}/> */}
    <Route path='/placeorder' element={<PlaceOrder/>}/>
    <Route path="/orderdetails" element={<OrderDetails />} />
    <Route path='/cart' element={<Cart setShowLogin={setShowLogin} />} />


    </Routes>
    </div>
  )
}

export default App
