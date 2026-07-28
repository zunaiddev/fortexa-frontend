import ProfilePic from "./ProfilePic.tsx";
import H1 from "./Elements/H1.tsx";
import Span from "./Elements/Span.tsx";
import VerticalMenuIcon from "../Icons/VerticalMenuIcon.tsx";
import SearchIcon from "../assets/SearchIcon.tsx";
import InputField from "./Fields/InputField.tsx";
import {useForm} from "react-hook-form";
import Button from "./Fields/Button.tsx";

function RightChatPanel() {
    const {register, formState: {errors}} = useForm<{ message: string }>();
    const messages = [
        {id: 1, text: "Hii", mine: false},
        {id: 2, text: "Hello", mine: true},
        {id: 3, text: "How are you?", mine: false},
        {id: 4, text: "I'm fine.", mine: true},
    ];

    return (
        <div className="relative flex h-full w-full flex-col overflow-hidden bg-slate-900/95 text-white">
            <div className="flex items-center justify-between border-b border-white/5 bg-slate-950/80 px-4 py-3 backdrop-blur">
                <div className="flex min-w-0 items-center gap-3">
                    <ProfilePic src={undefined} latter="A"/>
                    <div className="min-w-0">
                        <H1 className="truncate text-lg font-semibold">John</H1>
                        <Span className="truncate text-xs text-slate-400">This is description</Span>
                    </div>
                </div>
                <div className="flex shrink-0 items-center gap-2 text-slate-300">
                    <button className="rounded-full p-2 transition-colors hover:bg-white/5 hover:text-white" aria-label="Search chat">
                        <SearchIcon/>
                    </button>
                    <button className="rounded-full p-2 transition-colors hover:bg-white/5 hover:text-white" aria-label="More options">
                        <VerticalMenuIcon/>
                    </button>
                </div>
            </div>
            <div className="flex-1 overflow-y-auto bg-[radial-gradient(circle_at_top,rgba(29,99,237,0.14),transparent_34%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent_20%)] px-4 py-5">
                <div className="mx-auto flex w-full max-w-3xl flex-col gap-3">
                    {messages.map((message) => (
                        <div
                            key={message.id}
                            className={`flex ${message.mine ? "justify-end" : "justify-start"}`}
                        >
                            <span
                                className={`max-w-[78%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-lg shadow-black/10 ring-1 ${
                                    message.mine
                                        ? "rounded-br-md bg-blue-600 text-white ring-blue-400/20"
                                        : "rounded-bl-md bg-slate-800/90 text-slate-100 ring-white/10"
                                }`}
                            >
                                {message.text}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
            <div className="border-t border-white/5 bg-slate-950/85 px-4 py-4 backdrop-blur">
                <div className="mx-auto flex w-full max-w-3xl items-end gap-3">
                    <InputField
                        placeholder="Enter message..."
                        register={register("message")}
                        error={errors.message}
                        className="rounded-xl"
                    />
                    <Button className="w-auto rounded-xl px-5 py-3">Send</Button>
                </div>
            </div>
        </div>
    );
}

export default RightChatPanel;
