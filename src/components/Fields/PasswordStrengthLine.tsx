import type {JSX} from "react";
import PasswordLine from "./PasswordLine.tsx";

interface Props {
    password: string
}

// const PASSWORD_STRENGTH = [
//     {text: "Very Weak", color: "bg-red-500"},
//     {text: "Weak", color: "bg-orange-500"},
//     {text: "Medium", color: "bg-yellow-500"},
//     {text: "Strong", color: "bg-green-500"},
// ] as const;

function PasswordStrengthLine({password}: Props): JSX.Element | null {
    if (!password) {
        return null;
    }

    return (
        <div className="w-full flex gap-1 px-1">
            <PasswordLine className="bg-red-500 rounded-l-sm"/>
            <PasswordLine className="bg-orange-500"/>
            <PasswordLine className="bg-yellow-500"/>
            <PasswordLine className="bg-green-500 rounded-r-sm"/>
        </div>
    );
}

export default PasswordStrengthLine;