

import React, { useContext } from 'react'
import { FaTrash } from "react-icons/fa";
import { AddCartContext } from '../../ContextApi/Cartcontext';

const CartItems = ({image, title, description, price,  quantity, id}) => {

     let {increaseQty,decreaseQty,removeFromCart } = useContext(AddCartContext)
    


  return (
     <div className="flex gap-6 border-b pb-6 mb-6 items-center">

      
      <img
        src={image}
        className="w-24 h-24 object-contain"
        alt="product"
      />

     
      <div className="flex-1">
        <h2 className="text-lg font-semibold">{title}</h2>

        <p className="text-gray-500 text-sm mt-1 line-clamp-2">
          {description}
        </p>

        <p className="font-bold mt-2">${price}</p>
      </div>

     
      <div className="flex items-center gap-3 bg-gray-200 px-3 py-1 rounded-lg">
        <button  className="text-lg cursor-pointer" onClick={()=>decreaseQty(id)}>-</button>
       <span>{quantity}</span>
        <button  className="text-lg cursor-pointer" onClick={()=>increaseQty(id)}>+</button>
      </div>

     
      <button  className="text-red-500 text-xl ml-4" onClick={()=>removeFromCart(id)}>
        <FaTrash className='h-[30px]' />
      </button>

    </div>
  )
}

export default CartItems