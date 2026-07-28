import ProfilePic from "./ProfilePic.tsx";
import ArrowDownIcon from "../Icons/ArrowDownIcon.tsx";

function UserChat() {
    return (
        <div className="w-full max-w-lg flex py-3 rounded-lg text-white px-3 group hover:bg-gray-500/50 cursor-pointer">
            <ProfilePic src={undefined} latter="A"/>
            <div className="flex justify-between w-full ml-3">
                <div className="flex flex-col">
                    <h2 className="text-sm font-bold">John</h2>
                    <small className="">Online</small>
                </div>
                <div className="flex flex-col items-end justify-end">
                    <span>Wednesday</span>
                    <ArrowDownIcon
                        className="translate-x-2 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                    />
                </div>
            </div>
        </div>
    );
}

export default UserChat;