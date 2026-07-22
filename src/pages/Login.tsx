import Container from "../components/Container.tsx";
import {useForm} from "react-hook-form";
import type {AuthFormData} from "../utils/types.ts";
import AuthForm from "../components/Forms/AuthForm.tsx";
import InputField from "../components/Fields/InputField.tsx";
import Button from "../components/Fields/Button.tsx";
import AuthH1 from "../components/AuthH1.tsx";
import StraightLine from "../components/StraightLine.tsx";
import LinkField from "../components/LinkField.tsx";
import OAuthButtons from "../components/Fields/OAuthButtons.tsx";

function Login() {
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
                <AuthH1>Welcome Back</AuthH1>

                <InputField register={register("username", {
                    required: "Enter username"
                })} label="Username" error={errors.username} disabled={isSubmitting} autoComplete="username"/>

                <div className="w-full flex flex-col  items-end gap-2">
                    <InputField type="password" register={register("password", {
                        required: "Enter Password"
                    })} label="Password" error={errors.password} disabled={isSubmitting}
                                autoComplete="current-password"/>
                    <LinkField to="/auth/forgot-username" text=""
                               linkText="Forget Password?" disabled={isSubmitting}/>
                </div>

                <Button isSubmitting={isSubmitting} className="mt-1">Login</Button>

                <StraightLine/>

                <OAuthButtons disabled={isSubmitting}/>

                <div className="space-y-2 mt-5">
                    <LinkField to="/auth/signup" text="Don't have an account?" linkText="Sign up"
                               disabled={isSubmitting}/>
                    <LinkField to="/auth/forgot-username" text="Forgot your username?"
                               linkText="Find it here" disabled={isSubmitting}/>
                </div>
            </AuthForm>
        </Container>
    );
}

export default Login;