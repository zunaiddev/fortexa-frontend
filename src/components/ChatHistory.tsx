import H1 from "./Elements/H1.tsx";
import {APP_NAME} from "../constants/constants.ts";
import ChatLeftIcon from "../Icons/ChatLeftIcon.tsx";
import VerticalMenuIcon from "../Icons/VerticalMenuIcon.tsx";
import UserChat from "./UserChat.tsx";

function ChatHistory() {
    return (
        <div
            className="h-full sm:w-screen sm:max-w-lg p-2 relative w-screen bg-slate-950 sm:relative border border-r-gray-500 flex flex-col">
            <div className="flex justify-between items-center pt-3">
                <H1 className="text-2xl font-bold">{APP_NAME}</H1>
                <div className="flex gap-3">
                    <ChatLeftIcon/>
                    <VerticalMenuIcon/>
                </div>
            </div>
            <div className="max-h-full space-y-4 mt-5 overflow-y-auto">
                <UserChat/>
                <UserChat/>
                <UserChat/>
                <UserChat/>
                <UserChat/>
                <UserChat/>
                <UserChat/>
                <UserChat/>
                <UserChat/>
                <UserChat/>
                <UserChat/>
                <UserChat/>
            </div>
        </div>
    );
}

export default ChatHistory;