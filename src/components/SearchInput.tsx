import type {InputHTMLAttributes} from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
    onClick?: () => void;
}

function SearchInput({onClick, ...props}: Props) {
    return null;
}

export default SearchInput;