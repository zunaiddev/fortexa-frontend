import type {JSX} from "react";

function ClockIcon(): JSX.Element {
    return (
        <svg width="12" height="12" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
            <circle cx="6" cy="6" r="5" stroke="#8696A0" stroke-width="1.2" fill="none"/>
            <path d="M6 3.2V6L8 7.5" stroke="#8696A0" stroke-width="1.2" fill="none" stroke-linecap="round"
                  stroke-linejoin="round"/>
        </svg>
    );
}

export default ClockIcon;