import type {JSX, ReactNode} from "react";
import ToolTip from "./ToolTip.tsx";
import SettingsIcon from "../Icons/SettingsIcon.tsx";
import {NavLink} from "react-router-dom";
import ChatIcon from "../Icons/ChatIcon.tsx";
import UserProfileIcon from "../Icons/UserProfileIcon.tsx";
import IncognitoIcon from "../Icons/IncognitoIcon.tsx";

function UserMenu(): JSX.Element {
    return (<div className="flex flex-col justify-between h-full py-2 px-2">
        <div className="space-y-2">
            <Row text="Chats" to="/chats" icon={<ChatIcon/>}/>
            <Row text="Incognito" to="/incognito" icon={<IncognitoIcon/>}/>
            <Row text="Settings" to="/settings" icon={<SettingsIcon/>}/>
            <Row text="Profile" to="/profile" icon={<UserProfileIcon/>}/>
        </div>
    </div>);
}

function Row({text, to, icon}: { text: string, to: string, icon: ReactNode }): JSX.Element {
    return (<ToolTip text={text}>
        <NavLink
            to={to}
            className={({isActive}) => `flex items-center justify-center p-3 rounded-full transition-all duration-200 ${
                isActive
                    ? "bg-zinc-700 text-white shadow-lg"
                    : "text-red-500 hover:bg-zinc-700 hover:text-zinc-300"
            }`
            }
        >
            {icon}
        </NavLink>
    </ToolTip>);
}

export default UserMenu;