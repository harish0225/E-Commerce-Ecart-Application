import { onAuthStateChanged } from 'firebase/auth'
import React, { Children, createContext, useEffect, useState } from 'react'
import { _Auth } from '../backend/Bass'

export let Authcontext = createContext()
const ContextApi = ({children}) => {//for logout automatic
    let [useData, setdata] = useState()
    useEffect(()=>
    {
        let logout=onAuthStateChanged(_Auth,(user)=>{
           if(user?.emailVerified==true)
           {
            setdata(user)
           }
           else{
            setdata(null)
           }
        })
        return()=>logout()//due to clousers
    },[])

    console.log(useData);
    return (
      
        <Authcontext.Provider value={useData}>
            {children}
        </Authcontext.Provider>
    )
}

export default ContextApi