import React, { useContext } from 'react'
import { StoreContext } from '../../Context/StoreContext'
import './Cart.css'
import { useNavigate } from 'react-router-dom'

const Cart = ({ setShowLogin }) => {
  const navigate = useNavigate()
  const {
    food_list,
    addToCart,
    RemoveFromCart,
    CartItems,
    GetTotalAmount,
    user,
    setRedirectAfterLogin
  } = useContext(StoreContext)

  const handleProceed = () => {
    if (user) {
      navigate('/placeorder')
    } else {
      setRedirectAfterLogin('/cart')  // 👈 Save redirect
      setShowLogin(true)
    }
  }

  return (
    <div className='cart'>
      <div className='cart-items'>
        <div className='cart-items-title'>
          <p>Item</p>
          <p>Picture</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Actions</p>
        </div>

        {food_list.map((item, index) => {
          const quantity = CartItems[item._id]
          if (quantity > 0) {
            const total = quantity * item.price
            return (
              <div className='cart-item-row' key={index}>
                <p>{item.name}</p>
                <img src={item.image} alt={item.name} />
                <p>₹{item.price}</p>
                <div className='qty-controls'>
                  <button className='qty-btn' onClick={() => RemoveFromCart(item._id)}>-</button>
                  <span>{quantity}</span>
                  <button className='qty-btn' onClick={() => addToCart(item._id)}>+</button>
                </div>
                <p className='total'>₹{total}</p>
                <button className='remove-btn' onClick={() => RemoveFromCart(item._id)}>Remove</button>
              </div>
            )
          }
          return null
        })}
      </div>

      <div className='bill-details'>
        <h3>Bill Details</h3>
        <div>
          <p>Item Total</p> 
          <p>₹{GetTotalAmount()}</p>
        </div>
        <div>
          <p>Delivery Fee</p>
          <p>₹{10}</p>
        </div>
        <div>
          <p>Total Amount</p>
          <p>₹{GetTotalAmount() + 10}</p>
        </div>
      </div>

      <button onClick={handleProceed}>
        Proceed to Payment
      </button>
    </div>
  )
}

export default Cart
