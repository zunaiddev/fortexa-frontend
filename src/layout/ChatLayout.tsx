import type {JSX} from "react";
import UserMenu from "../components/UserMenu.tsx";
import {Outlet} from "react-router-dom";

function ChatLayout(): JSX.Element {
    return (<div className="w-full min-h-full flex">
        <UserMenu/>
        <div className="w-full border overflow-hidden border-gray-500 rounded border-r-0 border-b-0">
            <Outlet/>
        </div>
    </div>);
}

export default ChatLayout;