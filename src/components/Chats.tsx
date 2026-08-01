import type {JSX} from "react";

import Chat from "./Chat.tsx";
import type {Message} from "../utils/types.ts";

interface Props {
    messages: Array<Message>;
}

function Chats({messages}: Props): JSX.Element {
    return (<div
        className="flex-1 overflow-y-auto px-4 py-5">
        <div className="flex w-full flex-col gap-3">
            {messages.map((message: Message): JSX.Element => (
                <Chat key={message.id} message={message}/>
            ))}
        </div>
    </div>);
}

export default Chats;