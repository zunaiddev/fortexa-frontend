import type {JSX} from "react";
import {twMerge} from "tailwind-merge";

function ArrowDownIcon({className}: { className?: string }): JSX.Element {
    return (
        <svg className={twMerge("size-4 text-white", className)} aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
             width="24" height="24" fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="m19 9-7 7-7-7"/>
        </svg>
    );
}

export default ArrowDownIcon;