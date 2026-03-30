import React, { useEffect, useState } from 'react'
import { createContext } from 'react'

export let AddCartContext = createContext()

const AddCart = ({children}) => {
//let [cartItems, setCartItems] = useState([]); for local storage i changed

let [cartItems, setCartItems] = useState(()=>{
let storedData=localStorage.getItem("cartItems")
return storedData ? JSON.parse(storedData):[]

});

//if already product exists inb cart to make increment
function addtocart(product) {

    setCartItems(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }

const increaseQty = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

// const increaseQty = (id) => {
//   setCartItems(prev =>
//     prev.map(item =>
//       item.id === id
//         ? { ...item, qty: item.qty + 1 }
//         : item
//     )
//   );
// };

  const decreaseQty = (id) => {
    setCartItems(
      cartItems
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
          )
          .filter((item) => item.quantity > 0)
    );
  };

// // const decreaseQty = (id) => {
// //   setCartItems(prev =>
// //     prev
// //       .map(item =>
// //         item.id === id
// //           ? { ...item, qty: item.qty - 1 }
// //           : item
// //       )
// //       .filter(item => item.qty > 0)
// //   );
// };
    const removeFromCart = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
   
  };

//if in refresh the cart items in cart should not vanish so we storre in localstorage
localStorage.setItem("name","harishts")//if i reload the page page the cart items will be deleted automaticall so we used localstorage
useEffect(()=>
{
  localStorage.setItem("cartItems",JSON.stringify(cartItems))
},[cartItems])
  return (
     <AddCartContext.Provider value={{ cartItems, setCartItems, addtocart,increaseQty,decreaseQty,removeFromCart }}>
      {children}
    </AddCartContext.Provider>
  )
}

export default AddCart