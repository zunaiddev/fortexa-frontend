import type {JSX} from "react";
import ChatScreen from "../components/ChatScreen.tsx";
import ChatHistory from "../components/ChatHistory.tsx";

function Chats(): JSX.Element {
    return (<div
        className="w-full h-full flex border-2 border-gray-500 border-r-transparent border-b-transparent rounded-tl-md overflow-hidden">
        <ChatHistory/>
        <ChatScreen/>
    </div>);
}

export default Chats;