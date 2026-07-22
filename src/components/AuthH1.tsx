import type {JSX} from "react";

interface Props {
    children: string;
}

function AuthH1({children}: Props): JSX.Element {
    return (
        <h1 className="font-roboto text-white text-[2rem] font-medium">
            {children}
        </h1>
    );
}

export default AuthH1;