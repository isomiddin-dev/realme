import smartphone from "../../assets/img/categories/smartphones.svg"
import tv from "../../assets/img/categories/tv.svg"
import laptop from "../../assets/img/categories/laptop.svg"
import smartwatch from "../../assets/img/categories/smartwatch.svg"



export default function Category() {
    return(
        <section className="bg-neutral-100 py-10 ">
            <div className=" container mx-auto px-5 grid grid-cols-4  gap-5 max-[1060px]:grid-cols-3 max-[800px]:grid-cols-2 max-[660px]:grid-cols-1">

                <div className="bg-white  flex flex-col items-center rounded-4xl py-8  cursor-pointer  shadow-blue-700 transition-all duration-300 hover:shadow-2xl">
                    <img src={smartphone} alt="" />
                    <h1 className="font-poppins font-medium text-3xl ">Smartphones</h1>
                </div>

                <div className="bg-white flex flex-col   items-center rounded-4xl  py-8   cursor-pointer  shadow-amber-300 transition-all duration-300 hover:shadow-2xl">
                    <img src={tv} alt="" />
                    <h1 className="font-poppins font-medium text-3xl ">TV</h1>
                </div>

                <div className="bg-white flex flex-col   items-center rounded-4xl  py-8   cursor-pointer  shadow-green-400 transition-all duration-300 hover:shadow-2xl">
                    <img src={laptop} alt="" />
                    <h1 className="font-poppins font-medium text-3xl ">Laptop</h1>
                </div>

                 <div className="bg-white flex flex-col    items-center rounded-4xl  py-8   cursor-pointer  shadow-amber-500 transition-all duration-300 hover:shadow-2xl">
                    <img src={smartwatch} alt="" />
                    <h1 className="font-poppins font-medium text-3xl ">Accessories</h1>
                </div>
            </div>
        </section>
    )
}