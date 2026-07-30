import { createBrowserRouter, Outlet } from "react-router-dom";
import App from "./App";
import Realme from "./components/sections/Realme";
import { CartProvider } from "./context/CartContext";
import CartPage from "./components/Page/CartPage";
 
 function RootLayout(){
    return(
        <CartProvider>
            <Outlet />
        </CartProvider>
    )
 }

export const router = createBrowserRouter([

    {
        element: <RootLayout></RootLayout>,
        children: [
            {
                path: "/",
                element: <App />  
            },
            {
                path: "/Realme",
                element:  <Realme></Realme>
            },
            {
                path: "/cart",
                element:  <CartPage></CartPage>
            }
        ]
    }
])
