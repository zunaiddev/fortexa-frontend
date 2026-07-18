import {Outlet} from "react-router-dom";

function RootLayout() {
    return (
        <div className="bg-mainBg h-screen w-screen">
            <Outlet/>
        </div>
    );
}

export default RootLayout;