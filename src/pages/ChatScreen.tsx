import LeftChatPanel from "../components/LeftChatPanel.tsx";
import RightChatPanel from "../components/RightChatPanel.tsx";
import UserMenu from "../components/UserMenu.tsx";

function ChatScreen() {
    return (
        <div className="w-full h-full flex">
            <UserMenu/>
            <div
                className="w-full h-full flex border-2 border-gray-500 border-r-transparent border-b-transparent rounded-tl-md overflow-hidden">

                <LeftChatPanel/>
                <RightChatPanel/>
            </div>
        </div>
    );
}

export default ChatScreen;