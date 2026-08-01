import type {JSX} from "react";
import ToolTip from "./ToolTip.tsx";
import SettingsIcon from "../Icons/SettingsIcon.tsx";
import {Link} from "react-router-dom";
import ChatIcon from "../Icons/ChatIcon.tsx";
import UserProfileIcon from "../Icons/UserProfileIcon.tsx";

function UserMenu(): JSX.Element {
    return (<div className="flex flex-col justify-between h-full py-2 pl-3">
        <div>
            <ToolTip text="Chats">
                <Link to={"/chats"}>
                    <ChatIcon/>
                </Link>
            </ToolTip>
        </div>
        <div className="space-y-4">
            <ToolTip text="Settings">
                <Link to="/settings">
                    <SettingsIcon/>
                </Link>
            </ToolTip>
            <ToolTip text="Profile">
                <Link to="/profile">
                    <UserProfileIcon/>
                </Link>
            </ToolTip>
        </div>
    </div>);
}

export default UserMenu;