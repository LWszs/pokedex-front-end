import { Outlet } from "react-router-dom";
import HeaderMain from "../Header/HeaderMain";

function LayoutMain(){
    return(

        <div className="relative">
        
            <HeaderMain ikonToko="/pokeball1.svg" ikonPusat="/pokeball2.svg"/>

            <Outlet/>
        
        </div>

    );
}

export default LayoutMain;