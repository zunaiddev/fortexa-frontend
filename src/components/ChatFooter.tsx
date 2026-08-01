import type {JSX} from "react";
import InputField from "./Fields/InputField.tsx";
import Button from "./Fields/Button.tsx";
import type {FieldError, UseFormRegister} from "react-hook-form";

interface Props {
    register: UseFormRegister<{ message: string }>,
    errors: FieldError | undefined
}

function ChatFooter({register, errors}: Props): JSX.Element {
    return (<div className="border-t border-white/5 bg-slate-950/85 px-4 py-4 backdrop-blur">
        <div className="w-full flex items-end gap-3">
            <InputField
                placeholder="Enter message..."
                register={register("message")}
                error={errors.message}
            />
            <Button className="w-auto rounded-xl px-5 py-3">
                Send
            </Button>
        </div>
    </div>);
}

export default ChatFooter;