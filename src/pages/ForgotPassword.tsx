import type {JSX} from "react";
import Container from "../components/Container.tsx";
import {useForm} from "react-hook-form";
import Button from "../components/Fields/Button.tsx";
import type {EmailFormData} from "../utils/types.ts";
import AuthForm from "../components/Forms/AuthForm.tsx";
import H1 from "../components/Elements/H1.tsx";
import EmailField from "../components/Fields/EmailField.tsx";
import Span from "../components/Elements/Span.tsx";

function ForgotPassword(): JSX.Element {
    const {register, handleSubmit, formState: {errors}} = useForm<EmailFormData>();

    function onSubmit(values: unknown): void {
        console.log(values);
    }

    return (<Container>
        <AuthForm onSubmit={handleSubmit(onSubmit)}>
            <H1>Forgot Password</H1>
            <Span className="mb-7">
                A password reset link will be sent to your registered email address.
            </Span>
            <EmailField register={register} errors={errors}/>

            <Button>Submit</Button>
        </AuthForm>
    </Container>);
}

export default ForgotPassword;