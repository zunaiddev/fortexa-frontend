import type {JSX} from "react";
import GoogleIcon from "../../Icons/GoogleIcon.tsx";
import GithubIcon from "../../Icons/GithubIcon.tsx";

interface Props {
    type: "GOOGLE" | "GITHUB",
    disabled: boolean;
    onClick: () => void;
}

function OAuthButton({type = "GOOGLE", disabled, onClick}: Props): JSX.Element {
    const isGoogle = type === "GOOGLE";

    return (
        <button
            type="button"
            disabled={disabled}
            onClick={onClick}
            className={`w-full rounded px-3 py-2 flex items-center justify-center gap-2 cursor-pointer select-none border transition-colors
                ${isGoogle
                ? "bg-white text-gray-700 border-gray-300 hover:bg-gray-50 active:bg-gray-100" : "bg-gray-900 text-white border-gray-900 hover:bg-gray-800 active:bg-black"}
                disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-inherit`}
        >
            {isGoogle ? <GoogleIcon/> : <GithubIcon/>}
            <span>{isGoogle ? "Continue with Google" : "Continue with GitHub"}</span>
        </button>
    );
}

export default OAuthButton;