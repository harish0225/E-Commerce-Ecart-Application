import React, { useContext } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { CiSearch } from "react-icons/ci";
import { signOut } from 'firebase/auth';
import { _Auth } from '../../../../backend/Bass';
import { Authcontext } from '../../../../ContextApi/ContextApi';
import { AddCartContext } from '../../../../ContextApi/Cartcontext';

const Menu = ( {search,setsearch}) => {

  let {setCartItems}=useContext(AddCartContext)
  let data=useContext(Authcontext)
console.log(data)

  async function handlelogout()
  {
    try{
        await signOut(_Auth)//signout from fibrebase to logout
        setCartItems([])
    }
    catch(err){
  toast.error(err.message)
  console.log(err)
    }
  }


  function validuser()
  {
    return(
   <>
  
   
    <section className='flex items-center gap-2'>
      <img className='w-8 rounded-full cursor-pointer' src={data?.photoURL} alt=""/>
      <p>{data?.displayName}</p>
    </section>

    <button onClick={handlelogout} className='text-black'>logout</button>
   
<NavLink to='/cart' className={({isActive})=>//inside navlink isActive is present
      isActive ?'text-white border-white border-b-2':'hover:bg-blue-500 p-1.5 rounded-[5px]'
      }>Cart</NavLink>
   </>
    )
  }

  function invaliduser()
  {
    return(
      <>
      <NavLink to='/login' className={({isActive})=>//inside navlink isActive is present
      isActive ?'text-white border-white border-b-2':'hover:bg-blue-500 p-1.5 rounded-[5px]'
      }>login</NavLink>

      <NavLink to='/register' className={({isActive})=>
      isActive ?'text-white border-white border-b-2':'hover:bg-blue-500 p-1.5 rounded-[5px]'
      }>Register</NavLink>
      </>
    )
  }

  return (
    <div className='flex gap-10  justify-center items-center'>
 <div className='flex justify-center items-center'>
        <CiSearch className='relative top-0 left-6'/>
        <form action="">
        <input type="text" placeholder='search' value={search} onChange= {(e)=>setsearch(e.target.value)} className='px-7 border-none outline-0 bg-amber-50 rounded-2xl py-1 w-2xs'/>
      </form>
      </div>
        {/* <Link to ="/home">Home</Link> */}


        {/* <Link to ="/login">Login</Link>
        <Link to ="/register">Register</Link> */}

        <NavLink to="/home" className={({isActive})=>  //used to indicate a link i am present in a particular page
        isActive?'text-white border-white border-b-1':''}>Home</NavLink> 
        {/* // else empty */}
        
          {data?validuser():invaliduser()}

        
    </div>
  )
}

export default Menu