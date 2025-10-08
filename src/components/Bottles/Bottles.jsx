import React, { use, useEffect, useState } from "react";
import { Bottle } from "../Bottle/Bottle";
import { addStoreCart, getStoreCart, removeFromCart } from "../../Utilities/localstorage";
import Cart from "../Cart/Cart";


export const Bottles = ({ bottlePromise }) => {

    const [cart , setCart] = useState([])

  const bottles = use(bottlePromise);

  // UseEffect
  useEffect(() => {
    const storedCardIds = getStoreCart()
    // console.log(storedCardIds)

    const storeCart = []

    for( const id of storedCardIds){
      const carBottle = bottles.find(bottle => bottle.id == id)

      if(carBottle){
        storeCart.push(carBottle)
      }
    }

    setCart(storeCart)
  }, [])
  

  const handleAddToCart = (bottle)=> {
    // console.log('Hello Welcome to Bangladesh', bottle)

    const newCart = [...cart, bottle]
    setCart(newCart)

    // Save the bottle id in the storage
    addStoreCart(bottle.id)
  }

  const handleRemoveCartId = id => {
    const remainingCart = cart.filter(bottle => bottle.id !== id)

    setCart(remainingCart)

    removeFromCart(id)
  }

  return (
    <div>
        <h3 className="font-bold">Bottle : {bottles.length}</h3>
        <p className="font-bold">Add to cart : {cart.length}</p>

        <Cart cart={cart} handleRemoveCartId={handleRemoveCartId}/>

      <div className="grid grid-cols-3 gap-5">
        {bottles.map((bottle) => (
          <Bottle key={bottle.id} bottle={bottle} handleAddToCart={handleAddToCart}></Bottle>
        ))}
      </div>
    </div>
  );
};
