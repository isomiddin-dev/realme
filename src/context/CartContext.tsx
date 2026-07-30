import { createContext, useContext, useState, type ReactNode } from "react"
import type { Product } from "../types/Product";



type CartItem = Product & {quantity: number}

type CartContextType = {
    cartItems: CartItem[], 
    addToCart: (Product: Product) => void,
    updateQuantity: (id: number, quantity: number) => void,
    removeFromCart: (id: number) => void,
    totalCount: number
}


const  CartContext = createContext<CartContextType | null>(null);

export function CartProvider({children}: {children: ReactNode}){
    const [cartItems,setCartItems ] = useState<CartItem[]>([])

    const addToCart =(Product: Product) =>{
        setCartItems(prev => {
            const existing = prev.find(item => item.id === Product.id)
            if (existing) {
                return prev.map(item => item.id === Product.id ? {...item, quantity: item.quantity +1} : item)
            }
            return [...prev, {...Product, quantity: 1}]
        })
    }

    const updateQuantity=(id: number, quantity: number) => {
        if (quantity <= 0) {
            removeFromCart(id)
            return
        }

        setCartItems(prev => prev.map(item => item.id === id ? {...item, quantity} : item))
    }


    const removeFromCart =(id: number) =>{
        setCartItems(prev => prev.filter(item => item.id !== id))
    }

    const totalCount = cartItems.reduce((sum, item) => sum +item.quantity, 0)

    return(
        <CartContext.Provider value={{cartItems, addToCart, removeFromCart, totalCount, updateQuantity}}>
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    const context = useContext(CartContext)

    if(!context) throw new Error("useCart must be used within CartProvider")

    return context
}