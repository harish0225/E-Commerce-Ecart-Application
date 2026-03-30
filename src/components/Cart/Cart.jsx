

import React, { useContext } from 'react'

import CartItems from './CartItems';
import { AddCartContext } from '../../ContextApi/Cartcontext';

const Cart = () => {
  let { cartItems,increaseQty,decreaseQty,removeFromCart } = useContext(AddCartContext)

function total_price() {
  return cartItems.reduce((curr, item) => {
    return curr + item.price * item.quantity;
  }, 0);
}


let Subtotal = total_price();
let Discount = 0.10 * Subtotal;
let Delivery_fee = Subtotal > 100 ? 0 : 50;
let total = Subtotal - Discount + Delivery_fee;
 
  return (

    <div className='flex bg-gray-100 gap-8 h-[calc(100vh-75px)]' >
      <section id='leftsection' className="p-10 bg-gray-100  w-[60%]">
        <h1 className="text-3xl font-semibold mb-8">YOUR CART</h1>

        <div className="bg-white p-6 rounded-xl shadow-md border-1 border-gray-300 w-[700px]">
          {cartItems.map((item) => (
            <CartItems key={item.id}
            id={item.id}
              image={item.image}
              title={item.title}
              price={item.price}
                quantity={item.quantity}
            />
          ))}
        </div>

      </section>
      <section id='rightsection'>
        <div className='h-[350px] w-[400px] mt-27 bg-white p-6 rounded-xl shadow-md w-[40%]'>
          <h1 className='font-bold text-3 mb-3'>Order Summary</h1>
          <div className='flex justify-between mr-2'>
            <div className='flex flex-col gap-2 text-1xl'>
              <p>Subtotal</p>
              <p>Discount (-10%)</p>
              <p className='border-b-1 border-gray-400 pb-4 '>Delivery Fee</p>
              <p>Total</p>
            </div>
            <div className='flex flex-col gap-2 text-end'>
              <p>${Subtotal.toFixed(2)}</p>
              <p>{Discount.toFixed(2)}</p>
              <p className='border-b-1 border-gray-400 pb-4'>{Delivery_fee}</p>
              <p>{total.toFixed(2)}</p>
            </div>
          </div>
        </div>

      </section>
    </div>

  )
}


//harish- projectnmmkmkmkk
export default Cart