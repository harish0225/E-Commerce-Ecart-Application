import './index.css'
import {createRoot} from 'react-dom/client'
import App from './App'
import { RouterProvider } from 'react-router-dom'
import { Myapp } from './map/Map'
import { Toaster } from 'react-hot-toast'
import ContextApi from './ContextApi/ContextApi'
import AddCart from './ContextApi/Cartcontext'
createRoot(document.getElementById("root")).render(
    <>
     {/* <ContextApi/>
    <RouterProvider router={Myapp}>
    </RouterProvider>
    <Toaster /> */}

    <ContextApi>
        <AddCart>
   <RouterProvider router={Myapp}>
    </RouterProvider>
    <Toaster />
        </AddCart>
 
    </ContextApi>
    </>
)