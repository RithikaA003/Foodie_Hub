import React, { createContext, useState, useEffect } from 'react'
import { food_list } from '../assets/assets'

export const StoreContext = createContext(null)

const StoreContextPro = (props) => {
  const [CartItems, setCartItems] = useState({})
  const [redirectAfterLogin, setRedirectAfterLogin] = useState(null)
  const [user, setUser] = useState(null) // ✅ Add user state

  useEffect(() => {
    console.log(CartItems)
  }, [CartItems])

  const addToCart = (ItemId) => {
    setCartItems(prev => ({
      ...prev,
      [ItemId]: prev[ItemId] ? prev[ItemId] + 1 : 1
    }))
  }

  const RemoveFromCart = (ItemId) => {
    setCartItems(prev => {
      const updated = { ...prev }
      if (updated[ItemId] > 1) {
        updated[ItemId] -= 1
      } else {
        delete updated[ItemId]
      }
      return updated
    })
  }

  const GetTotalAmount = () => {
    let totalAmt = 0
    for (const item in CartItems) {
      const itemInfo = food_list.find(i => i._id === item)
      if (itemInfo) {
        totalAmt += itemInfo.price * CartItems[item]
      }
    }
    return totalAmt
  }

  const GetTotalCount = () => {
    return Object.keys(CartItems).length
  }

  const ContextValue = {
    food_list,
    addToCart,
    RemoveFromCart,
    CartItems,
    GetTotalAmount,
    GetTotalCount,
    redirectAfterLogin,
    setRedirectAfterLogin,
    user,               // ✅ Expose user
    setUser             // ✅ Expose setUser
  }

  return (
    <StoreContext.Provider value={ContextValue}>
      {props.children}
    </StoreContext.Provider>
  )
}

export default StoreContextPro
