                                                                                              import React, { useContext, useState } from 'react'
import { _Auth } from '../../../../backend/Bass'
import { createUserWithEmailAndPassword, sendEmailVerification,updateProfile } from "firebase/auth";
import { useNavigate } from 'react-router-dom';
import  toast,{Toaster} from 'react-hot-toast'
import { Authcontext } from '../../../../ContextApi/ContextApi';
const Register = () => {
let navigate=useNavigate()

let data=useContext(Authcontext)
    let [state, setState] = useState(
        {
            name: "",
            email: "",
            gender: "",
            password: "",
            confirmpassword: ""
        }
    )

    function handleregi(e)
    {
        let {value,name}=e.target
        setState(
            {
                ...state,[name]:value
            }
        )
    }


let[submit,setsubmit]=useState(
    {
       name: "",
            email: "",
            gender: "",
            password: "",
            confirmpassword: "" 
    }
)

    async function handlesubmit(e)
    {
       e.preventDefault()
        try{
            if(state.password===state.confirmpassword)
        {
            setsubmit(state)
            let{email,password}=state
            let firedata= await createUserWithEmailAndPassword(_Auth,email,password)
            console.log(firedata.user)

            await updateProfile(firedata.user,{
                displayName:state.name,
                photoURL:"https://static.vecteezy.com/system/resources/previews/018/765/757/original/user-profile-icon-in-flat-style-member-avatar-illustration-on-isolated-background-human-permission-sign-business-concept-vector.jpg"

            })
            
            await sendEmailVerification(firedata.user)
            toast.success("verification sent successfully")
            navigate("/login")

            // updateprofile
            
        }
        else{
            console.log("password mis match");
            
        }
        }
        
        catch(err){
            console.log(err);
      toast.error(err.message)

        }
    }
    return (



        <div className='flex flex-col justify-center items-center mt-16   border-amber-300'>
            <h1 className='font-bold text-[25px]'>Registration details</h1>
            <form  className='flex flex-col justify-center  items-center shadow-2xl rounded-2xl mt-6 gap-3 w-[330px] px-6' onSubmit={handlesubmit}>
                <div className='flex flex-col w-full'>
                    <label>Username:</label>
                    <input type="text" placeholder='enter name' name='name' value={state.name}  onChange={handleregi} className='h-8 w-full  shadow font-extralight bg-white px-1 rounded-[3px]' />
                </div>


                <div className='flex flex-col w-full'>
                    <label>Email:</label>
                    <input type="email" placeholder='enter email' name='email' value={state.email} onChange={handleregi} className='h-8 shadow w-full font-extralight px-1 rounded-[3px]' />
                </div>

                <div className='flex flex-col w-full'>
                    <label>Gender</label>
                    <div className='flex gap-1'>
                        <input type="radio" name='gender' value="male"  onChange={handleregi} checked={state.gender === "male"} />
                    <label>Male</label>
                    <input type="radio" name='gender' value="female"  onChange={handleregi} checked={state.gender === "female"} />
                    <label>Female</label>
                    <input type="radio" name='gender' value="others"  onChange={handleregi} checked={state.gender === "others"} />
                    <label>others</label>
                    </div>
                    
                </div>




                <div className='flex flex-col w-full'>
                    <label>Password</label>
                    <input type="password" placeholder='enter password' name='password' value={state.password} onChange={handleregi} className='h-8 shadow w-full font-extralight px-1 rounded-[3px]' />
                </div>

                <div className='flex flex-col w-full'>
                    <label>Confirm Password</label>
                    <input type="password" placeholder='confirm password' name='confirmpassword' value={state.confirmpassword} onChange={handleregi} className='h-8 shadow w-full font-extralight px-1 rounded-[3px]' />
                </div>

                <button type="submit" className='bg-blue-500 text-white px-4 py-2 rounded mt-4'>Register</button>
            </form>
            <Toaster />
        </div>
    )
}

export default Register