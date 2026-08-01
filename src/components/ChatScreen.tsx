import {useForm} from "react-hook-form";
import type {Message, UserProfile} from "../utils/types.ts";
import Chats from "./Chats.tsx";
import ChatHeader from "./ChatHeader.tsx";
import ChatFooter from "./ChatFooter.tsx";

function ChatScreen() {
    const {register, formState: {errors}} = useForm<{ message: string }>();
    const profile: UserProfile = {
        name: "John Doe",
        description: "Message Privately",
        profilePic: null
    }

    const messages: Array<Message> = [
        {id: 1, text: "Hii", time: "9:45pm", mine: false, status: "READ"},
        {id: 2, text: "Hello", time: "9:45pm", mine: true, status: "READ"},
        {id: 3, text: "How are you?", time: "9:45pm", mine: false, status: "SENT"},
        {id: 4, text: "I'm fine.", time: "9:45pm", mine: true, status: "IN_PROGRESS"},
        {id: 5, text: "I'm fine.", time: "9:45pm", mine: true, status: "READ"},
        {id: 6, text: "I'm fine.", time: "9:45pm", mine: true, status: "DELIVERED"},
        {id: 7, text: "I'm fine.", time: "9:45pm", mine: true, status: "SENT"},
    ];

    return (
        <div className="relative flex h-full w-full flex-col overflow-hidden bg-slate-900/95 text-white">
            <ChatHeader profile={profile}/>
            <Chats messages={messages}/>
            <ChatFooter register={register} errors={errors}/>
        </div>
    );
}

export default ChatScreen;
