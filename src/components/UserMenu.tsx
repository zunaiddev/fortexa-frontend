import type {JSX} from "react";
import SearchIcon from "../assets/SearchIcon.tsx";
import ToolTip from "./ToolTip.tsx";

function UserMenu(): JSX.Element {
    return (<div className="space-y-3 h-full px-3 py-2">
        <ToolTip text="Chats">
            <SearchIcon/>
        </ToolTip>
        <SearchIcon/>
        <SearchIcon/>
        <SearchIcon/>
        <SearchIcon/>
        <SearchIcon/>
        <SearchIcon/>
    </div>);
}

export default UserMenu;