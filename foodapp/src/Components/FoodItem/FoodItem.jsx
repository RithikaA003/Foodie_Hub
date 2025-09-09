import React, { useState, useContext } from 'react'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../Context/StoreContext'
import { useNavigate } from 'react-router-dom'
import './FoodItem.css'

const FoodItem = ({ id, name, description, price, image }) => {
  const { addToCart, RemoveFromCart, CartItems } = useContext(StoreContext)
  const navigate = useNavigate()

  const handleAddToCart = () => {
    addToCart(id) 
    navigate("/cart") 
  }

  return (
    <div className='food-item'>
      <div className='food-item-image-container'>
        <img src={image} alt="" className='food-item-image' />

        {!CartItems[id] ? (
          <img
            className='add'
            onClick={() => addToCart(id)}
            src={assets.add_icon_white}
            alt="Add"
          />
        ) : (
          <div className='food-item-counter'>
            <img className='plus' onClick={() => addToCart(id)} src={assets.add_icon_green} alt="Increase"/>
            <p>{CartItems[id]}</p>
            <img className="minus"src={assets.remove_icon_red} alt="Remove" onClick={() => RemoveFromCart(id)}/>
          </div>
        )}
      </div>

      <div className='food-item-info'>
        <p>{name}</p>
      </div>
      <p className='food-item-desc'>{description}</p>
      <p className='food-item-price'>${price}</p>

      <button className="add-to-cart-btn" onClick={handleAddToCart}>Add to Cart</button>
    </div>
  )
}

export default FoodItem
