import type {FieldError, UseFormRegisterReturn} from "react-hook-form";
import {type InputHTMLAttributes, type JSX, useEffect, useState} from "react";
import EyeOpenIcon from "../../Icons/EyeOpenIcon.tsx";
import EyeCloseIcon from "../../Icons/EyeCloseIcon.tsx";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
    register: UseFormRegisterReturn,
    error: FieldError | undefined,
    label?: string;
    type?: "text" | "password";
}

function InputField({register, error, label, type = "text", ...props}: Props): JSX.Element {
    const [show, setShow] = useState(false);
    const isPass: boolean = type === 'password';

    useEffect(() => console.log(show), [show]);

    function handleShow() {
        setShow(!show);
    }

    return (
        <div className="w-full min-w-50">
            <div className="relative">
                <input
                    type={type === "password" ? (show ? "text" : "password") : type}
                    {...register}
                    {...props}
                    placeholder=""
                    className={`peer w-full bg-transparent text-white text-sm border outline-none ${
                        error ? "border-error-text" : "border-border"
                    } rounded-md px-3 py-3 ${isPass && "pr-10"}`}
                />

                <label
                    className={`pointer-events-none absolute left-2.5 bg-mainBg px-1 ${error ? "text-error-text" : "text-slate-400"} text-sm transition-all duration-200 origin-left -top-2.5 scale-90 peer-placeholder-shown:top-3 peer-placeholder-shown:scale-100 peer-focus:-top-2.5 peer-focus:scale-90`}
                >
                    {label}
                </label>
                {isPass &&
                    <div onClick={handleShow} className="absolute right-3 -translate-y-1/2 top-1/2 cursor-pointer">
                        {show ? <EyeCloseIcon/> : <EyeOpenIcon/>}
                    </div>}
            </div>
            {error && <small className="text-error-text ml-2">{error.message}</small>}
        </div>
    );
}

export default InputField;