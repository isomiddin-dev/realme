 import { useCart } from "../context/CartContext"
import type { Product } from "../types/Product"
 
 


export default function ProductCard({ id, image, title, text, price,color,memory}: Product){
    const {addToCart} = useCart()

     return(      
      
      <div className="bg-white rounded-3xl flex flex-col items-center py-10 hover:shadow-2xl hover:scale-105 transition-all duration-300 ease-in-out hover:shadow-purple-400 cursor-pointer">

                        <img src={image} alt="" />

                        <h1 className="font-poppins font-medium text-3xl mt-3 mb-2 ">{title}</h1>

                        <p className="font-poppins font-light text-lg ">{text}</p>

                        <h4 className="font-poppins font-bold text-xl mb-4">Rp {price.toLocaleString("id-ID")}</h4>


                        <button 
                            onClick={() => addToCart({id, image, title, text, price,color,memory})}
                            className="bg-amber-300 text-black rounded-2xl w-32 h-10  font-poppins font-semibold text-sm hover:border hover:bg-white hover:text-black hover:shadow-xl hover:shadow-amber-300">
                              Beli Sekarang
                        </button>
      </div>
              
     )
}


