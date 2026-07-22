import type {JSX} from "react";
import {twMerge} from "tailwind-merge";

interface Props {
    className?: string;
}

function StraightLine({className}: Props): JSX.Element {
    return (
        <div className={twMerge("w-full relative my-5", className)}>
            <div className="w-full h-px rounded bg-gray-400 "/>
            <span
                className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 bg-mainBg text-white font-roboto px-3 text-sm">OR</span>
        </div>
    );
}

export default StraightLine;