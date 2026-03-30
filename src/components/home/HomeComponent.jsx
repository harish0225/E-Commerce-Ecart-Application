import React from 'react'
import {Link} from "react-router-dom"
const HomeComponent = ({ img, title, price, description, id }) => {
  return (
    <>
      <div className='w-[290px] h-[400px] flex flex-col rounded-[8px] shadow-2xl hover:border-2 border-blue-500'>
        <div className='flex items-center justify-center mt-3 w-full h-[180px]'>
          <img src={img} alt="product" className='w-[70%] h-full object-contain'></img>
        </div>


        <div className='flex flex-col w-full px-4 pt-2 pb-3  overflow-hidden'>

          <div  className="flex flex-col gap-1 flex-1">
            <h1 className='text-[14px] font-bold leading-tight'>{title.slice(0, 28)}</h1>
            <h2 className="text-[13px] text-gray-600 leading-snug">{description.slice(0, 90)}</h2>
            <h3 className="font-bold text-[14px]">${price}</h3>
          </div>


         <Link to={`/productdetails/${id}`}>
                    <button className="w-full py-1.5 text-[12px] font-semibold text-blue-500 border border-blue-500 hover:bg-blue-500 hover:text-white transition-all cursor-pointer rounded-[4px]">
                        View data
                    </button>
                    </Link>
        </div>


      </div>


    </>
  )
}

export default HomeComponent