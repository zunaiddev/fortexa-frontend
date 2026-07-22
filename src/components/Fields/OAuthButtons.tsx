import OAuthButton from "./OAuthButton.tsx";
import type {JSX} from "react";

interface Props {
    disabled: boolean
}

function OAuthButtons({disabled}: Props): JSX.Element {
    return (<>
            <OAuthButton type="GOOGLE" disabled={disabled} onClick={() => {
            }}/>

            <OAuthButton type="GITHUB" disabled={disabled} onClick={() => {
            }}/>
        </>
    );
}

export default OAuthButtons;