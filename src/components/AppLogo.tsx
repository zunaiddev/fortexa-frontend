import AppIcon from "../Icons/AppIcon.tsx";
import {APP_NAME} from "../constants/constants.ts";


function AppLogo() {
    return (
        <div className="w-full h-full flex items-center justify-center gap-2">
            <AppIcon/>
            <h1 className="text-[#3a1ab6] font-bold text-xl">{APP_NAME}</h1>
        </div>
    );
}

export default AppLogo;