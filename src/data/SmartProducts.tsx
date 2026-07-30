import  smartCamera from "../assets/img/smart/realme-camera.svg"
import  smartHairdyer from "../assets/img/smart/realme-hairdyer.svg"
import type { Product } from "../types/Product"


export const smartproducts: Product[] =[
    {
        id: 5,
        image: smartCamera,
        title: "Realme Smart Cam",
        text: "Perlindungan Maksimal", 
        price:699000,
        color: "Night Sea",
        memory: "4 + 128GB"
    },
    {
        id: 6,
        image: smartHairdyer,
        title: "Realme Hair Dryer", 
        text: "Mengeringkan dengan Cepat",
        price:299000,
        color: "Night Sea",
        memory: "4 + 128GB"
    }
]