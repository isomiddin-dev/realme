import Hero from "../components/sections/Hero";
import Category from "../components/sections/Category";
import  Realme from "../components/sections/Realme";
import RealmeBuds from "../components/sections/RealmeBuds";
import Smart from "../components/sections/Smart";


 

export default function Main(){
    return(
        <>
            <Hero></Hero>      
            <Category></Category>
            <Realme></Realme>
            <RealmeBuds></RealmeBuds>
            <Smart></Smart>
        </>
        
    )
}