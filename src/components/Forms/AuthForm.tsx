import type {HtmlHTMLAttributes, JSX, ReactNode} from "react";
import AppLogo from "../AppLogo.tsx";
import {twMerge} from "tailwind-merge";

interface Props extends HtmlHTMLAttributes<HTMLFormElement> {
    children: ReactNode;
    className?: string;
}

function AuthForm({children, className, ...props}: Props): JSX.Element {
    return (
        <form
            className={twMerge("relative px-3 py-4 w-full max-w-md rounded-lg flex justify-center flex-col items-center gap-4", className)}
            {...props}>
            <AppLogo/>
            {children}
        </form>
    );
}

export default AuthForm;