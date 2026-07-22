import type {JSX} from "react";
import {Link} from "react-router-dom";
import {twMerge} from "tailwind-merge";

interface Props {
    to: string;
    text: string;
    linkText: string;
    disabled?: boolean;
    className?: string;
}

function LinkField({to, text, linkText, disabled, className}: Props): JSX.Element {
    return (
        <p className={twMerge("text-center text-sm text-slate-300", className)}>
            {text}{" "}
            <Link
                to={to}
                className={`text-indigo-400 font-medium hover:text-indigo-300 hover:underline underline-offset-4 transition-colors ${disabled && "pointer-events-none"}`}
            >
                {linkText}
            </Link>
        </p>
    );
}

export default LinkField;