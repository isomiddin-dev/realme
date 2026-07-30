import {   Menu, Search, ShoppingCart, User } from "lucide-react";
import { useState } from "react";
import  realmeLogo  from "../assets/img/navbar/realme-logo.svg";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";


export default function Navbar() {
    const [openSidebar, setOpenSidebar] = useState(false)
    const {totalCount} =useCart()

    return(
        
        <div className="container mx-auto max-[1280px]:mx-0  ">
            <nav className="h-full px-5 py-5 relative flex justify-between  items-center gap-7 max-[1280px]:gap-20  ">

                 
                {/* burger */}

                <div className="flex  items-center gap-15 max-[1030px]:gap-6 z-10">
                  <Menu   
                        className="max-[400px]:w-5 z-10 hidden! max-[1030px]:block!   text-neutral-400"
                        onClick={() => setOpenSidebar(!openSidebar)}
                  /> 

                    <Link to="/">
                         <img src={realmeLogo} alt="" />
                    </Link> 

                    <ul className="flex items-center   gap-8   text-white cursor-pointer max-[1280px]:gap-5 max-[1030px]:hidden">    
        
                       <li className="text-[#393E46] text-lg z-10 hover:text-black hover:scale-110 transition-all duration-100 ease-in-out">Smartphone</li>
                    
                       <li className="text-[#393E46] text-lg z-10 hover:text-black hover:scale-110 transition-all duration-100 ease-in-out">TV</li>

                       <li className="text-[#393E46] text-lg z-10 hover:text-black hover:scale-110 transition-all duration-100 ease-in-out">Laptop</li>
                  
                       <li className="text-[#393E46] text-lg z-10 hover:text-black hover:scale-110 transition-all duration-100 ease-in-out">Aksesoris</li>

                     </ul>
                </div>

             

                
                        
                        {/* icon */}
                <div className=" text-black  flex gap-6 max-[1280px]:mr-0 max-[1025px]:absolute  max-[1025px]:right-3 shrink-0 max-[400px]:gap-3">
                  <Search  className="max-[400px]:w-5 hover:scale-105 transition-all duration-300 ease-in-out hover:bg-neutral-300" />
                  <Link to="/cart" className="relative ">
                     <ShoppingCart   className="max-[400px]:w-5 hover:scale-105 transition-all duration-300 ease-in-out hover:bg-neutral-300" />
                     {totalCount > 0 && (
                        <span className="absolute -top-1 -right-1 bg-black text-white text-xs font-poppins w-3 h-3 rounded-full flex justify-center items-center">
                            {totalCount}
                        </span>
                     )}
                  </Link>
                  <User    className="max-[400px]:w-5 hover:scale-105 transition-all duration-300 ease-in-out hover:bg-neutral-300" />
                </div>

                        {/* sidebar */}

                <div className={`fixed h-full w-1/2 bg-black top-0 left-0 px-10   py-10 z-1 max-[1030px]:flex justify-center items-center max-[500px]:w-3/4 hidden transition-transform ${openSidebar ?  "translate-x-0" : "-translate-x-full"}`}>
                    <ul className="flex flex-col gap-4 text-white">
                         <li className="text-white text-lg ">Smartphone</li>
                    
                         <li className="text-white text-lg ">TV</li>

                        <li className="text-white text-lg ">Laptop</li>

                         <li className="text-white text-lg ">Aksesoris</li>
                    </ul>
                </div>
            </nav>
        </div>     
       
         
    )

}