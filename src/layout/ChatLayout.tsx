import type {JSX} from "react";
import UserMenu from "../components/UserMenu.tsx";
import {Outlet} from "react-router-dom";

function ChatLayout(): JSX.Element {
    return (<div className="w-full h-full flex">
        <UserMenu/>
        <Outlet/>
    </div>);
}

export default ChatLayout;