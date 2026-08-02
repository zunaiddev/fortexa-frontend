import type {JSX} from "react";
import SecurityDetailCard from "./SecurityDetailCard.tsx";
import type {UserDetails} from "../../utils/types.ts";

interface Props {
    user: UserDetails
}

function SecurityCard({user}: Props): JSX.Element {
    return (<section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4">
            <p className="text-sm font-medium text-slate-500">Profile details</p>
            <h2 className="text-lg font-semibold text-slate-900">Email and password</h2>
        </div>

        <SecurityDetailCard
            label="Email"
            value="john.carter@example.com"
            meta={`Last updated ${user.emailLastUpdated}`}
            actionLabel="Edit"
        />

        <div className="h-3"/>

        <SecurityDetailCard
            label="Password"
            value="Not set"
            meta="Password login is not enabled for this account"
            actionLabel="Change"
        />
    </section>);
}

export default SecurityCard;