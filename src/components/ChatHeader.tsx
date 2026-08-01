import type {JSX} from "react";
import ProfilePic from "./ProfilePic.tsx";
import H1 from "./Elements/H1.tsx";
import Span from "./Elements/Span.tsx";
import SearchIcon from "../assets/SearchIcon.tsx";
import VerticalMenuIcon from "../Icons/VerticalMenuIcon.tsx";
import type {UserProfile} from "../utils/types.ts";

interface Props {
    profile: UserProfile;
}

function ChatHeader({profile}: Props): JSX.Element {
    return (<div
        className="flex items-center justify-between border-b border-white/5 bg-slate-950/80 px-4 py-3 backdrop-blur">
        <div className="flex min-w-0 items-center gap-3">
            <ProfilePic src={undefined} latter={profile.name[0]}/>
            <div className="min-w-0">
                <H1 className="truncate text-lg font-semibold">{profile.name}</H1>
                {profile.description && <Span className="truncate text-xs text-slate-400">{profile.description}</Span>}
            </div>
        </div>
        <div className="flex shrink-0 items-center gap-2 text-slate-300">
            <button className="rounded-full p-2 transition-colors hover:bg-white/5 hover:text-white"
                    aria-label="Search chat">
                <SearchIcon/>
            </button>
            <button className="rounded-full p-2 transition-colors hover:bg-white/5 hover:text-white"
                    aria-label="More options">
                <VerticalMenuIcon/>
            </button>
        </div>
    </div>);
}

export default ChatHeader;