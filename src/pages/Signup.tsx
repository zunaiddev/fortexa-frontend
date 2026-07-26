import Container from "../components/Container.tsx";
import {useForm} from "react-hook-form";
import type {AuthFormData} from "../utils/types.ts";
import InputField from "../components/Fields/InputField.tsx";
import Button from "../components/Fields/Button.tsx";
import RegEx from "../utils/RegEx.ts";
import AuthForm from "../components/Forms/AuthForm.tsx";
import H1 from "../components/Elements/H1.tsx";
import LinkField from "../components/LinkField.tsx";
import StraightLine from "../components/StraightLine.tsx";
import OAuthButtons from "../components/Fields/OAuthButtons.tsx";
import PasswordStrengthLine from "../components/Fields/PasswordStrengthLine.tsx";
import BlockView from "../components/Elements/BlockView.tsx";

function Signup() {
    const {
        register,
        handleSubmit,
        formState: {isSubmitting, errors},
    } = useForm<AuthFormData>({
        defaultValues: {
            username: 'john',
            password: "John@1232"
        }
    });

    async function onSubmit(data: AuthFormData): Promise<void> {
        await new Promise<void>((res) =>
            setTimeout(res, 5000));
        console.log("Form Data:", data);
    }

    return (
        <Container className="p-3">
            <AuthForm onSubmit={handleSubmit(onSubmit)}>
                <H1>Create An Account</H1>
                <InputField register={register("username", {
                    required: "Enter username",
                    pattern: {
                        value: RegEx.username.reg,
                        message: RegEx.username.message
                    }
                })} label="Username" error={errors.username} disabled={isSubmitting} autoComplete="username"/>

                <InputField type="password" register={register("password", {
                    required: "Enter Password",
                    pattern: {
                        value: RegEx.password.reg,
                        message: RegEx.password.message
                    }
                })} label="Enter Password" error={errors.password} disabled={isSubmitting} autoComplete="new-password"/>

                <PasswordStrengthLine password="sumyy"/>

                <InputField type="password" register={register("password", {
                    required: "Password Don't Match",
                    pattern: {
                        value: RegEx.password.reg,
                        message: RegEx.password.message
                    }
                })} label="Confirm Password" error={errors.password} disabled={isSubmitting}
                            autoComplete="new-password"/>

                <Button isSubmitting={isSubmitting} className="mt-1">Signup</Button>

                <StraightLine/>
                <OAuthButtons disabled={false}/>

                <LinkField to="/auth/login" text="Already have an account?"
                           linkText="Log in"/>
                <BlockView isSubmitting={isSubmitting}/>
            </AuthForm>
        </Container>
    );
}

export default Signup;