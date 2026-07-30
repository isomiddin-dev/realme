import realmeTen  from "../../assets/img/hero/hero-img.svg";

export default function Hero() {
    return (
        <section className="px-4 max-[650px]:px-6 max-[1024px]:px-10  ">
            <div className="container mx-auto bg-[url('assets/img/hero/realme-logo.svg')] bg-cover flex justify-between items-center px-15 max-[1030px]:px-10 max-[768px]:px-6 py-16 max-[1030px]:py-14 max-[768px]:py-12">
                
                <div className=" flex flex-col z-10">

                    <h1 className="text-black text-6xl font-poppins -z-10 font-medium mb-6  max-[1030px]:text-4xl max-[450px]:text-2xl">
                       Realme 10 Pro+ 5G 
                    </h1>

                    <h4 className="text-3xl  font-poppins font-medium -z-10">
                        Curved Display, New Vision
                    </h4>

                    <p className="text-black text-lg font-light  -z-10   max-[450px]:text-sm">
                        120Hz Curved Vision display | 108MP Pro light Camera
                    </p>

                     <div className="mt-15" >
                        <h5 className="text-2xl -z-10 font-poppins font-semibold mb-4">
                            Rp 5.999.000
                        </h5>

                         <button className="bg-black -z-20 text-white mb-2 rounded-2xl w-32 h-10 mr-3 transition-all duration-300 ease-in-out hover:shadow-xl hover:shadow-black font-poppins font-semibold text-sm hover:border hover:bg-white hover:text-black ">
                        Cek Spesifikasi
                         </button>

                        <button className="bg-amber-300 -z-20 text-black rounded-2xl w-32 h-10 transition-all duration-300 ease-in-out hover:shadow-xl hover:shadow-amber-300 font-poppins font-semibold text-sm hover:border hover:bg-white hover:text-black">
                          Beli Sekarang
                         </button>
                     </div>
                  
                </div>

                <div className="max-[1100px]:hidden">
                    <img src={realmeTen} alt="" />
                </div>
            </div>
        </section>
    );
}
 