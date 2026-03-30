import React, { useContext, useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { FaStar } from "react-icons/fa"
import { AddCartContext } from '../../ContextApi/Cartcontext'
import { toast } from 'react-hot-toast'

const Productdetails = () => {

  let navigate = useNavigate()
  let { id } = useParams()
  let [state, setState] = useState(null)

  //console.log(id)
  

  const loadData = async () => {
    try {
      let data = await fetch(`https://fakestoreapi.com/products/${id}`)
      let res = await data.json()
      setState(res)
      // console.log(res)
    } catch (error) {

      // console.log(error)
    }
  }

  useEffect(() => {
    loadData()
  }, [id])

  let ratecount = Math.round(state?.rating?.rate || 0)
  let count = 5

 




let{cartItems, setCartItems, addtocart} = useContext(AddCartContext)
function handleaddToCart(){
       // navigate('/cart')
        //setCartItems([...cartItems, state])
        addtocart(state)
        toast.success("added to cart")
    }


                



  return (
    <div className='min-w-screen min-h-screen'>

      <div className='w-full h-full flex flex-col justify-center items-center mt-6'>

        <div>
          <img src={state?.image} alt="" className='h-[400px] shrink-0' />
        </div>

        <div className='my-2 flex gap-4 text-[20px]'>

          <p className='font-semibold'>Price: ${state?.price}</p>

          <div className='flex justify-center items-center gap-0.5'>

            <p>{state?.rating?.rate}</p>

            <span className='flex gap-0.5'>

              {[...Array(count)].map((_, i) => (
                <FaStar
                  size={20}
                  key={i}
                  className={
                    i < ratecount
                      ? "text-yellow-400"
                      : "text-transparent [stroke:#FACC15] [stroke-width:30]"
                  }
                />
              ))}

            </span>

          </div>

        </div>

        <div className='w-[800px] flex flex-col justify-center items-center'>

          <h1 className='font-bold text-[28px] underline'>
            {state?.title}
          </h1>

          <p className='text-gray-800'>
            {state?.description}
          </p>

        </div>

<section >

    <Link to="/home">
          <button className='cursor-pointer font-semibold text-[18px] border-2 mt-2 border-blue-500 py-2 px-8 rounded-[2px] text-blue-500 hover:bg-blue-500 hover:text-white'>
             Close </button>
          
        </Link>
        <button className='bg-gray-800 ml-9 text-white px-6 py-2 mb-5 rounded-lg 
                            hover:bg-gray-900 transition cursor-pointer' onClick={handleaddToCart}>Add Cart</button>

</section>
      

      </div>

    </div>
  )
}

export default Productdetails