import React from 'react'
import Logo from './pages/auth/Logo'
import Menu from './pages/auth/Menu'

const Navbar = ( {search,setsearch,category,setcategory}) => {
    return (
        <div className=' items-center bg-amber-600 '>
            <div className='flex justify-between mx-10 py-4'>
                {/* <Logo /> befor after hero section */}
                <Logo setsearch={setsearch}  setcategory={setcategory}/>
                <Menu  search={search} setsearch={setsearch} />
            </div>

        </div>
    )
}

export default Navbar