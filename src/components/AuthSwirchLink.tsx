import type {JSX} from "react";
import {Link} from "react-router-dom";

interface Props {
    to: string;
    text: string;
    linkText: string;
}

function AuthSwitchLink({to, text, linkText}: Props): JSX.Element {
    return (
        <p className="text-center text-sm text-slate-300 mt-6">
            {text}{" "}
            <Link
                to={to}
                className="text-indigo-400 font-medium hover:text-indigo-300 hover:underline underline-offset-4 transition-colors"
            >
                {linkText}
            </Link>
        </p>
    );
}

export default AuthSwitchLink;