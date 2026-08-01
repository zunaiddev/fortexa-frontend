import type {JSX} from "react";

function DoubleTickIcon(): JSX.Element {
    return (
        <svg width="13" height="12" viewBox="0 0 22 12" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 6.5L5.5 11L14 1.5" stroke="#8696A0" stroke-width="1.6" fill="none" stroke-linecap="round"
                  stroke-linejoin="round"/>
            <path d="M6 6.5L10.5 11L21 1" stroke="#8696A0" stroke-width="1.6" fill="none" stroke-linecap="round"
                  stroke-linejoin="round"/>
        </svg>);
}

export default DoubleTickIcon;