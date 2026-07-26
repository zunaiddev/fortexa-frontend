import type {JSX} from "react";
import type {ElementProps} from "../../utils/types.ts";
import {twMerge} from "tailwind-merge";


function H1({children, className}: ElementProps<string>): JSX.Element {
    return (
        <h1 className={twMerge("font-roboto text-white text-[2rem] font-medium", className)}>
            {children}
        </h1>
    );
}

export default H1;