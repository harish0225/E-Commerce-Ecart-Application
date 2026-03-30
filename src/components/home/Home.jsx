import React, { useEffect, useState } from 'react'
import Layout from '../navbar/Layout'
import axios from "axios";
import HomeComponent from './HomeComponent';
import { useOutletContext } from 'react-router-dom';
import Footer from './Footer';
import Heroswiper from './HeroSwiper/Heroswiper';

const Home = () => {

  let [Data, setData] = useState([])
  let { search = ' ', setsearch, category, setcategory } = useOutletContext()
  let [isloading, issetloading] = useState(false)

  async function fetchdata() {
    let data = await fetch('https://fakestoreapi.com/products')
    let res = await data.json()
    setData(res)
    issetloading(true)
    console.log(res);

    //let data = await axios.get('https://fakestoreapi.com/products') 

    //used to bulid ourself json use this
    //  let data = await axios.get('http://localhost:3006/products')
    //   setData(data.data)
    //console.log(data.data);
  }

  useEffect(() => {
    fetchdata()
  }, [])

  function handleCategory(cat) {
    setcategory(cat)
    setsearch('')//to not display jewel if i click on it not to display in search button
  }
  console.log(category)

  return (
    <>
      <Heroswiper />
      {isloading?  (
        <>
        <ul className="flex justify-center items-center gap-8 mt-6 font-semibold text-[16px]">
        <li className="p-2 border-blue-400 border-2 rounded-[18px] text-blue-500 hover:bg-blue-500 hover:text-white cursor-pointer" onClick={() => handleCategory("men's clothing")}>Men's clothing</li>
        <li className="p-2 border-blue-400 border-2 rounded-[18px] text-blue-500 hover:bg-blue-500 hover:text-white cursor-pointer" onClick={() => handleCategory("jewelery")}>Jewelery</li>
        <li className="p-2 border-blue-400 border-2 rounded-[18px] text-blue-500 hover:bg-blue-500 hover:text-white cursor-pointer" onClick={() => handleCategory("electronics")}>Electronics</li>
        <li className="p-2 border-blue-400 border-2 rounded-[18px] text-blue-500 hover:bg-blue-500 hover:text-white cursor-pointer" onClick={() => handleCategory("women's clothing")}>Women's clothing</li>
      </ul>

      <div className="flex flex-wrap justify-center gap-x-14 gap-y-7 mt-10">
        {/* {Data.map((items)=>(
<div key={items.id}> */}
        {/* <h1>{items.id}</h1>
   <h1>{items.title}</h1>
   <img src={items.image} alt="" />
   <h1>{items.category}</h1>  */}
        {Data.filter((items) => items.category.toLowerCase().includes(search.toLowerCase()) && items.category.toLowerCase().includes(category.toLowerCase())).map((items) => (
          <div key={items.id}>
            <HomeComponent img={items.image} title={items.title} price={items.price} description={items.description} id={items.id} />

          </div>


        ))}
        {/* <HomeComponent img={items.image} title={items.title} price={items.price}  id={items.id} description={items.description}/> */}

      </div>
      {/* ))}
   </div>  */}

        </>
      ): <span className="loader"></span>}
      

      <Footer />
    </>


  )
}

export default Home