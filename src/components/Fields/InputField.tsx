import type {FieldError, UseFormRegisterReturn} from "react-hook-form";
import {type InputHTMLAttributes, type JSX, useState} from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
    register: UseFormRegisterReturn,
    error: FieldError | undefined,
    className?: string,
    label?: string;
    type?: "text" | "password";
}

function InputField({register, error, className, label, type = "text", ...props}: Props): JSX.Element {
    const [show, setShow] = useState(false);
    const isPass: boolean = type === 'password';

    function handleShow() {
        setShow(!show);
    }

    return (
        <div className="w-full max-w-sm min-w-50">
            <div className="relative">
                <input
                    className="peer w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-border rounded-md px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"/>
                <label
                    className="absolute cursor-text bg-mainBg px-1 left-2.5 top-2.5 text-slate-400 text-sm transition-all transform origin-left peer-focus:-top-2 peer-focus:left-2.5 peer-focus:text-xs peer-focus:text-slate-400 peer-focus:scale-90">
                    {label}
                </label>
            </div>
        </div>
    );
}

export default InputField;