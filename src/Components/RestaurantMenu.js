import { useParams } from "react-router"
import { useState,useEffect } from "react";
import MenuCard from "./MenuCard";
import { Link } from "react-router";
export default function RestaurantMenu() {
    const {id} = useParams();

        const [RestData, setRestData] = useState([]);
        const[selected,setSelected] = useState(null)

    useEffect(()=>{
    
        async function fetchData() {
           
           const proxyServer = "https://cors-anywhere.herokuapp.com/"
           const swiggyAPI = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;
           const response = await fetch(proxyServer+swiggyAPI);
           const data = await response.json();
           const tempData = data?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards;
           const filterData = tempData.filter((items)=>'title' in items?.card?.card);
           setRestData(filterData);
        }
   
        fetchData();
       },[])

       console.log(RestData);

    

    return (
        <>
            
            
            <div className="w-[80%] mx-auto mt-20">

                <div>
                    <Link to={`/city/delhi/${id}/search`}>
                        <p className="w-full py-4 text-black text-center bg-gray-300 rounded-4xl mb-5 border">Search for dishes</p>
                    </Link>
                 </div>

            <div>
                <button className={` ${selected==="veg"?"bg-green-600":"bg-gray-200"} text-black px-4 py-2 mr-3 rounded-2xl border`} onClick={()=>setSelected(selected==="veg"?null:"veg")}>Veg</button>
                <button className={`${selected==="nonveg"?"bg-red-600":"bg-gray-200"} text-black  px-4 py-2 mr-3 rounded-2xl border`} onClick={()=>setSelected(selected==="nonveg"?null:"nonveg")}>Non Veg</button>
            </div>
                {
                    RestData.map((menuItems)=><MenuCard key={menuItems?.card?.card?.title} menuItems={menuItems?.card?.card} foodselected={selected}></MenuCard>)
                }
            </div>
        </>
        
    )
}