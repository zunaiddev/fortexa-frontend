import type {JSX} from "react";
import type {Message} from "../utils/types.ts";
import ClockIcon from "../Icons/ClockIcon.tsx";
import SingleTickIcon from "../Icons/SingleTickIcon.tsx";
import DoubleTickIcon from "../Icons/DoubleTickIcon.tsx";
import FilledDoubleTickIcon from "../Icons/FilledDoubleTickIcon.tsx";

interface Props {
    message: Message;
}

function Chat({message}: Props): JSX.Element {
    const status = message.status;

    return (<div className={`flex flex-col gap-1 ${message.mine ? "items-end" : "justify-start"}`}>
        <div
            className={`max-w-[78%] w-fit rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-lg shadow-black/10 ring-1 ${
                message.mine
                    ? "rounded-br-md bg-blue-600 text-white ring-blue-400/20"
                    : "rounded-bl-md bg-slate-800/90 text-slate-100 ring-white/10"
            }`}
        >
            {message.text}
        </div>
        {message.mine && <div className="flex justify-center items-center gap-1">
            <span className="text-sm text-gray-400">{message.time}</span>
            {status === "IN_PROGRESS" ? <ClockIcon/> : status === "READ" ? <FilledDoubleTickIcon/> : status === "SENT" ?
                <DoubleTickIcon/> : <SingleTickIcon/>}
        </div>}
    </div>);
}

export default Chat;