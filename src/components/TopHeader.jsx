import { Link, useNavigate } from "react-router-dom"
import { IoMdSearch } from "react-icons/io";
import { FaRegHeart } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { useContext, useState } from "react";
import { CartContext } from "../context/cartContext";

const TopHeader = () => {

  const {cart} = useContext(CartContext)
  const [search ,setSearch] = useState("")
  const navigate = useNavigate()

  const handleSearch = (e)=>{
     e.preventDefault()
     if(!search.trim()) return 
     navigate(`/search?q${encodeURIComponent(search.trim())}`)

     setSearch("")
  }
  
  return (
    <>
      <header className="flex justify-around items-center ">
        <div className="logo">
            <Link to="/" ><img src="/logo.png" alt="Logo" className="w-15.5 sm:w-21.5 md:w-25" /> </Link>
        </div>

        <form onSubmit={handleSearch} className="search_bar flex justify-between  border-2 border-(--main_color) rounded-2xl overflow-hidden w-[50%] sm:w-[40%] md:w-[40%] h-[40px]  ">
            <input 
            type="text" 
            placeholder="Search for Product.." 
            id="search" 
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
            className="px-2" />
            <button 
            type="submit"
            className="border-l-8 bg-(--main_color) flex justify-center items-center cursor-pointer text-xl w-7.5 "><IoMdSearch /></button>
        </form>

        <div className="icons flex gap-4 items-center">
           
          <Link to="/cart" >
          <div className="cart flex items-center">
              <FaShoppingCart className="text-2xl" />
              <span className="text-(--main_color) top-0 pb-4" >{cart.length}</span>
           </div>
          </Link>
           
           
        </div>
      </header>
    </>
  )
}

export default TopHeader
