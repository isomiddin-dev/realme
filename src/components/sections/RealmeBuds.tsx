import budsBanner from "../../assets/img/realme-buds/buds-banner.svg"
import ProductCard from "../../ui/ProductCard"
import { budsproducts } from "../../data/BudsProduct"



export default function  Realme() {
    return(
        <section className="bg-neutral-100 py-10 ">
         <div  className="container mx-auto flex flex-col  items-center ">

                <div className="flex flex-col  items-center">  
                    <h1 className="font-poppins font-medium text-6xl max-[530px]:text-5xl max-[370px]:text-4xl ">Audio & Wearable</h1>

                    <h4 className="font-poppins font-medium text-3xl mt-2 mb-4 ">Dear to Leap</h4>

                    <button className="bg-black text-white rounded-2xl w-32 h-10 transition-all duration-300 ease-in-out font-poppins font-semibold text-sm hover:border hover:bg-white hover:text-black hover:shadow-xl hover:shadow-black">Lihat semua tipe</button>
                </div>


            <div className="grid grid-cols-4 px-5 gap-10 mt-7 max-[1360px]:grid-cols-3 max-[1015px]:grid-cols-2 max-[600px]:grid-cols-1">       
                <div className="col-span-2 max-[600px]:col-span-1">
                        <img src={budsBanner} alt="" />
                    </div>


                        {budsproducts.map(product => (
                        <ProductCard    
                             key={product.id}
                             id={product.id}
                             image={product.image}
                             title={product.title}
                             text={product.text}
                             price={product.price}
                             color={product.color}
                             memory={product.memory}
                              />      
                         ) )}

            </div> 

        </div>
        </section>
    )
}