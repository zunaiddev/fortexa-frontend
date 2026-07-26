import type {JSX} from "react";
import type {FieldErrors, UseFormRegister} from "react-hook-form";

import InputField from "./InputField.tsx";
import type {EmailFormData} from "../../utils/types.ts";

interface Props {
    register: UseFormRegister<EmailFormData>;
    errors: FieldErrors<EmailFormData>;
}

function EmailField({register, errors}: Props): JSX.Element {
    return (
        <InputField
            register={register("email", {
                required: "Email address is required.",
                maxLength: {
                    value: 250,
                    message: "Email address cannot exceed 250 characters.",
                },
                pattern: {
                    value: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
                    message: "Please enter a valid email address.",
                },
                setValueAs: (value: string) => value.trim().toLowerCase(),
            })}
            error={errors.email}
            label="Email"
            autoComplete="email"
        />
    );
}

export default EmailField;