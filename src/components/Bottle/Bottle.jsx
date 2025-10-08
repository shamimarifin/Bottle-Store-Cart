

import React from 'react'
import './Bottle.css'
export const Bottle = ({bottle, handleAddToCart}) => {

    const {img , name, price , ratings, category} = bottle


  return (
    <div className='card'>
        <img src={img} alt="" />
        <h2 className='mt-5 font-bold'>{name}</h2>
        <div className='flex justify-between'>
            <p>Price : ${price}</p>
            <p>Ratings : {ratings}</p>
        </div>
        <p>Category : {category}</p>
        <button className='bg-teal-800 text-white p-2 mt-3 rounded-md cursor-pointer hover:bg-teal-500 transition-all' onClick={()=> handleAddToCart(bottle)}>Buy Now</button>
    </div>
  )
}
