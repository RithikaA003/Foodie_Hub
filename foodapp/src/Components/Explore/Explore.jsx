import React from 'react'
import { menu_list } from '../../assets/assets'
import './Explore.css'

const Explore = ({ category, setCategory }) => {
  return (
    <div className="explore">
      <h4>Menu</h4>
      <div className="menu">
        {menu_list.map((menu, ind) => (
          <div
            key={ind}
            className={`menu-item ${category === menu.menu_name ? 'active' : ''}`}
            onClick={() =>
              setCategory(prev => (prev === menu.menu_name ? 'All' : menu.menu_name))
            }
          >
            <img src={menu.menu_image} alt={menu.menu_name} />
            <h5>{menu.menu_name}</h5>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Explore
