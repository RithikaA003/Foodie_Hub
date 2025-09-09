import React, { useState } from 'react'
import Navbar from '../../Components/Navbar/Navbar'
import Header from '../../Components/Header/Header'
import Explore from '../../Components/Explore/Explore'
import FoodDisplay from '../../Components/FoodDisplay/FoodDisplay'
import Footer from '../../Components/Footer/Footer'

const Home = () => {
    const[category,setCategory]=useState("All")
  return (
    <div>
     <Header/>
     <Explore category={category} setCategory={setCategory}/>
     <FoodDisplay category={category}/>
     <Footer/>
     
    </div>
  )
}

export default Home