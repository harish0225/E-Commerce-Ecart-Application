import React, { useState } from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'

const Layout = () => {
 let[search ,setsearch]=useState("")
 let[category,setcategory]=useState("")//for herosection
  return (
    <div>
        <Navbar  search={search} setsearch={setsearch} category={category} setcategory={setcategory}/>
        {/* //inside things used to work outlet */}
     <Outlet context={{ search, setsearch,category,setcategory}} />
    </div>
  )
}

export default Layout