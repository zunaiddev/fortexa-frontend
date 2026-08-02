import type {JSX} from "react";
import type {UserDetails} from "../../utils/types.ts";

interface Props {
    profile: UserDetails
}

function AccountCreationInfoCard({profile}: Props): JSX.Element {
    return (<section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-3">
            <div>
                <p className="text-sm font-medium text-slate-500">Account created with</p>
                <h2 className="text-lg font-semibold text-slate-900">{profile.createInfo.createdWith}</h2>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                            Created on {profile.createInfo.createdAt}
                        </span>
        </div>

        <p className="mt-3 text-sm text-slate-600">
            This account was created with {profile.createInfo.createdWith}. If you switch to manual signup later,
            it will show as manual.
        </p>
    </section>);
}

export default AccountCreationInfoCard;