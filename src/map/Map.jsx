import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/navbar/Layout";

import Login from "../components/navbar/pages/auth/Login";
import Register from "../components/navbar/pages/auth/Register";
import Home from "../components/home/Home";
import Productdetails from "../components/home/Productdetails";
import Cart from "../components/Cart/Cart";
export let Myapp = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [

            {
                path: '/home',
                element: <Home/>
            },
              {
                path:"/productdetails/:id",
                element:<Productdetails/>
            },
             {
                path : "/cart",
                element : <Cart/>
            },
            {
                path: '/login',
                element: <Login />
            },
            {
                path: '/register',
                element: <Register />
            },

        ]


    }
])