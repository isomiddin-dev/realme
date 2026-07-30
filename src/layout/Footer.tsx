 import Logo from "../assets/img/footer/footer-logo.svg"

 

export default function Footer() {
    return (
        <footer className="px-4 max-[650px]:px-6 max-[1024px]:px-10 py-10  ">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-4 gap-5 max-[1040px]:grid-cols-3 max-[791px]:grid-cols-2 max-[550px]:grid-cols-1" >
                    <div className="bg-neutral-200 rounded-4xl px-10 py-5  flex flex-col items-center">
                        <h3 className="font-poppins font-medium text-xl">Gratis Ongkir</h3>
                        <p className="font-poppins font-light    text-lg">Setiap pembelian diatas Rp 500.000</p>
                    </div>

                    <div className="bg-neutral-200 rounded-4xl px-10  py-5  flex flex-col items-center">
                        <h3 className="font-poppins font-medium text-xl">
                            Bisa Bayar di Tempat
                        </h3>

                        <p className="font-poppins font-light text-lg">
                            Maksimal pembelian Rp 8.000.000                       
                         </p>

                    </div>

                    <div className="bg-neutral-200 rounded-4xl  py-5 px-10  flex flex-col items-center">
                        <h3 className="font-poppins font-medium text-xl">
                            Produk Originial 
                        </h3>

                        <p className="font-poppins font-light    text-lg">
                          Garansi 100% Produk dan kualitas original
                        </p>
                    </div>

                    <div className="bg-neutral-200 rounded-4xl  py-5  px-10 flex flex-col items-center">
                        <h3 className="font-poppins font-medium text-xl">
                            Cicilan Tanpa Kartu Kredit
                        </h3>

                        <p className="font-poppins font-light  text-lg">
                            Dapatkan melalui aplikasi BRI Ceria
                        </p>

                    </div>
                </div>

                <div className="grid grid-cols-4 mt-8 max-[875px]:grid-cols-3 max-[791px]:grid-cols-2 max-[550px]:grid-cols-1">
                    <ul className="mb-3">
                        <li className="font-poppins font-medium text-xl">Dukungan</li>
                        <li className="font-poppins font-light text-lg">FAQ</li>
                        <li className="font-poppins font-light text-lg">Penyelesaian masalah</li>
                        <li className="font-poppins font-light text-lg">Tempat pusat perbaikan</li>
                    </ul>

                   <ul>
                        <li className="font-poppins font-medium text-xl">Tentang</li>
                        <li className="font-poppins font-light text-lg">Brand Kami</li>
                        <li className="font-poppins font-light text-lg">Ruang Redaksi</li>
                        <li className="font-poppins font-light text-lg">Toko</li>
                    </ul>


                     <ul>
                        <li className="font-poppins font-medium text-xl">Hubungi Kami</li>
                        <li className="font-poppins font-light text-lg">service.id@realme.com</li>
                    </ul>


                     <ul className="mt-3">
                        <img src={Logo} alt="" />
                        <li className="font-poppins font-light text-lg">"Realme - Menghubungkan Impian, Mengubah Hidup"</li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}