import type {HtmlHTMLAttributes, JSX, ReactNode} from "react";
import AppLogo from "../AppLogo.tsx";

interface Props extends HtmlHTMLAttributes<HTMLFormElement> {
    children: ReactNode;
}

function AuthForm({children, ...props}: Props): JSX.Element {
    return (
        <form className="px-3 py-4 w-full max-w-md rounded-lg flex justify-center flex-col items-center gap-4"
              {...props}>
            <AppLogo/>
            <h1 className="font-roboto text-white text-[2rem] font-medium">
                Create Your Account
            </h1>
            {children}
        </form>
    );
}

export default AuthForm;