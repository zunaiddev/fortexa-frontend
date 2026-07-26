import type {JSX, ReactNode} from "react";

interface Props {
    children: ReactNode;
    text: string;
}

function Tooltip({children, text}: Props): JSX.Element {
    return (
        <div className="relative inline-flex group">
            {children}

            <div
                className="absolute ml-6 whitespace-nowrap rounded-md bg-white px-3 py-1 text-xs text-slate-900 opacity-0 transition-opacity duration-200 group-hover:opacity-100 pointer-events-none z-50">
                {text}
            </div>
        </div>
    );
}

export default Tooltip;