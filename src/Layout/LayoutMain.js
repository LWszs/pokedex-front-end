import { Outlet } from "react-router-dom";
import HeaderMain from "../Header/HeaderMain";

function LayoutMain() {
    return (
        <div className="relative min-h-screen">

            <HeaderMain ikonToko="/pokeball1.svg" ikonPusat="/pokeball2.svg" />

            <div
                className="min-h-screen bg-repeat bg-top"
                style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/bodyBlackBg.png)` }}
            >
                <Outlet />
            </div>
        </div>
    );
}

export default LayoutMain;