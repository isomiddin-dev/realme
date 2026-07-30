import Header from "../../layout/Header";
import Footer from "../../layout/Footer";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import { TruckElectric, Minus, Plus, X, Check } from "lucide-react"
 

export default function CartPage(){
      const {cartItems,  removeFromCart,totalCount, updateQuantity} = useCart()
      const navigate = useNavigate()

      const totalPrice = cartItems.reduce((sum,item) => {
            const price = item.price
            return sum + price * item.quantity
      }, 0)


      if (cartItems.length === 0) {
            return(
                  <div className="flex flex-col justify-center items-center gap-5">
                        <h1 className="text-4xl font-poppins font-bold">Cart is empty</h1>

                        <button 
                              onClick={() => navigate("/")}
                              className="bg-black text-white w-38 h-12 rounded-full animate-bounce cursor-pointer">
                              Go to Shop
                        </button>
                  </div>
            )
      }


     return(
      <>
            <Header></Header>

       <section className=" mx-auto bg-neutral-100 py-10">

            <h1 className="text-6xl font-poppins font-medium text-center mb-10 max-[530px]:text-4xl">
                Keranjang
            </h1>

            {/* delivery part */}
            <div className="bg-white mx-15 max-[800px]:mx-4 flex items-center gap-4 px-8 py-6 mb-6 max-[500px]:px-4">

                <div className="bg-amber-400 rounded-full w-14 h-14 flex items-center justify-center shrink-0">
                    <TruckElectric className="text-black w-7 h-7" />
                </div>

                <div>
                    <h4 className="text-black text-lg font-poppins font-medium">Selamat !</h4>
                    <h4 className="text-neutral-500 text-base font-poppins font-light">
                        Selamat ! Anda berhak mendapatkan pengiriman gratis
                    </h4>
                </div>

            </div>

           
            <div className="bg-white mx-15 max-[800px]:mx-4 rounded-2xl overflow-hidden mb-6">

               {/* Head ul qator - mobil'da yashiriladi, chunki mobil kartada label kerak emas */}
                <div className="grid grid-cols-[40px_2fr_1fr_1fr_1fr_40px] gap-5 items-center px-8 py-4 border-b border-neutral-200 max-[800px]:hidden">
                    <span className="text-neutral-400 font-poppins text-sm">Semua</span>
                    <span className="text-neutral-400 font-poppins text-sm">Nama Produk</span>
                    <span className="text-neutral-400 font-poppins text-sm">Harga Satuan</span>
                    <span className="text-neutral-400 font-poppins text-sm">Jumlah</span>
                    <span className="text-neutral-400 font-poppins text-sm">Total</span>
                    <span></span>
                </div>

                {/* Produkt qatori */}
             <div>
              {cartItems.map(item => (
                       <div
                            key={item.id}
                            className="grid grid-cols-[40px_2fr_1fr_1fr_1fr_40px] items-center px-8 py-5 border-b border-neutral-200
                                       max-[800px]:flex max-[800px]:flex-col max-[800px]:items-stretch max-[800px]:px-4 max-[800px]:gap-3"
                       >
                            {/* Yuqori qator: checkbox + rasm + nom + narx (desktop) + counter (desktop) + total (desktop) + o'chirish */}
                            <div className="contents max-[800px]:flex max-[800px]:items-center max-[800px]:gap-4">

                                {/* check icon */}
                                <div className="bg-amber-400 rounded-full w-6 h-6 flex items-center justify-center shrink-0">
                                    <Check className="text-black w-4 h-4" />
                                </div>

                                {/* product card */}
                                <div className="flex gap-5 max-[800px]:flex-1">
                                    <img 
                                        src={item.image} 
                                        alt="" 
                                        className="w-16 h-20 max-[500px]:w-12 max-[500px]:h-16"
                                        />
                                    <div>
                                        <h1 className="text-xl font-poppins font-medium max-[500px]:text-base">
                                            {item.title}
                                        </h1>
                                        <p>{item.color}</p>
                                        <p>{item.memory}</p>
                                    </div>
                                </div>

                                {/* Harga Satuan — faqat desktop'da shu joyda */}
                                <span className="font-poppins text-black max-[800px]:hidden">
                                    Rp {item.price.toLocaleString("id-ID")}
                                </span>

                                {/* product counter — faqat desktop'da shu joyda */}
                                <div className="flex items-center border border-neutral-300 rounded-lg w-fit max-[800px]:hidden">
                                    <button 
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        className="px-3 py-1 text-neutral-500 hover:text-black">
                                        <Minus className="w-3 h-3" />
                                    </button>
                                    <span className="font-poppins px-2">{item.quantity}</span>
                                    <button 
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        className="px-3 py-1 text-neutral-500 hover:text-black">
                                        <Plus className="w-3 h-3" />
                                    </button>
                                </div>

                                {/* Total — faqat desktop'da shu joyda */}
                                <span className="font-poppins font-bold text-black max-[800px]:hidden">
                                    Rp {(item.price * item.quantity).toLocaleString("id-ID")}
                                </span>

                                {/* remove button */}
                                <button 
                                    onClick={() => removeFromCart(item.id)}
                                    className="text-neutral-400 hover:text-black justify-self-end">
                                    <X className="w-4 h-4" />
                                </button>
                            </div>

                            {/* Pastki qator — faqat mobil'da (≤800px) chiqadi: counter + total */}
                            <div className="hidden max-[800px]:flex max-[800px]:items-center max-[800px]:justify-between max-[800px]:pl-14">
                                <div className="flex items-center border border-neutral-300 rounded-lg w-fit">
                                    <button 
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        className="px-3 py-1 text-neutral-500 hover:text-black">
                                        <Minus className="w-3 h-3" />
                                    </button>
                                    <span className="font-poppins px-2">{item.quantity}</span>
                                    <button 
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        className="px-3 py-1 text-neutral-500 hover:text-black">
                                        <Plus className="w-3 h-3" />
                                    </button>
                                </div>

                                <span className="font-poppins font-bold text-black">
                                    Rp {(item.price * item.quantity).toLocaleString("id-ID")}
                                </span>
                            </div>
                       </div>
              ))}
             </div>

            </div>

            {/* Jami summa */}
            <div className="bg-white mx-15 max-[800px]:mx-4 rounded-2xl flex items-center justify-end gap-6 px-8 py-6 max-[460px]:flex-col max-[500px]:px-4">

                <h4 className="text-black text-xl font-poppins font-semibold max-[530px]:text-lg">Total</h4>

                <h4 className="text-black text-xl font-poppins font-medium max-[530px]:text-lg">
                    Rp {totalPrice.toLocaleString("id-ID")}
                </h4>

                <button className="bg-amber-300 text-black text-sm font-poppins px-8 py-3 max-[530px]:px-4 max-[530px]:text-xs max-[530px]:py-2 rounded-lg font-semibold hover:bg-amber-400 transition-colors">
                    Order ({totalCount})
                </button>

            </div>

        </section>

            <Footer></Footer>  
      </>
     )
}