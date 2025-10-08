

import React from 'react'

const Cart = ({cart, handleRemoveCartId}) => {

  return (
    <div className='flex gap-5 my-4'>

      {
        cart.map(bottle => <div key={bottle.id}>
          <img src={bottle.img} alt="" className='w-30'/>
          <h3>${bottle.name}</h3>
          <h4>{bottle.price}</h4>

          <button className='bg-black px-2 py-1 text-white cursor-pointer' onClick={()=> handleRemoveCartId(bottle.id)}>X</button>
        </div>)
      }

    </div>
  )
}

export default Cart