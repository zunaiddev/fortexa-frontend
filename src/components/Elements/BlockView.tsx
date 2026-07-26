import type {JSX} from "react";

interface Props {
    isSubmitting: boolean;
}

function BlockView({isSubmitting}: Props): JSX.Element | null {
    if (!isSubmitting) {
        return null;
    }

    return <div className="w-full h-full absolute"/>;
}

export default BlockView;