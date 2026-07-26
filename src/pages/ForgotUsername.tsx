import type {JSX} from "react";
import type {EmailFormData} from "../utils/types.ts";
import {useForm} from "react-hook-form";
import Container from "../components/Container.tsx";
import AuthForm from "../components/Forms/AuthForm.tsx";
import H1 from "../components/Elements/H1.tsx";
import Button from "../components/Fields/Button.tsx";
import EmailField from "../components/Fields/EmailField.tsx";
import Span from "../components/Elements/Span.tsx";

function ForgotUsername(): JSX.Element {
    const {register, handleSubmit, formState: {errors}} = useForm<EmailFormData>();

    function onSubmit(values: unknown): void {
        console.log(values);
    }

    return (<Container>
        <AuthForm onSubmit={handleSubmit(onSubmit)}>
            <H1>Forgot Username</H1>
            <Span className="mb-2">
                Your username will be sent to your registered email address.
            </Span>
            <EmailField register={register} errors={errors}/>

            <Button>Find Username</Button>
        </AuthForm>
    </Container>);
}

export default ForgotUsername;