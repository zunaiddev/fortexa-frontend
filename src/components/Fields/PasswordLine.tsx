import {twMerge} from "tailwind-merge";

interface Props {
    className: string,
}

function PasswordLine({className}: Props) {
    return (<div className={twMerge("h-1 w-full bg-gray-500/40", className)}/>);
}

export default PasswordLine;