import type {JSX} from "react";
import {twMerge} from "tailwind-merge";
import type {ElementProps} from "../../utils/types.ts";

function Span({children, className}: ElementProps<string>): JSX.Element {
    return (<span className={twMerge("text-white font-roboto text-center", className)}>{children}</span>);
}

export default Span;