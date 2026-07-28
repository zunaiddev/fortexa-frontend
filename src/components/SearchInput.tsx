import type {InputHTMLAttributes} from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
    onClick?: () => void;
}

function SearchInput({_onClick}: Props) {
    return null;
}

export default SearchInput;
