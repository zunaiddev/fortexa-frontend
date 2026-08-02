import type {JSX} from "react";
import type {UserLoginHistory} from "../../utils/types.ts";

interface Props {
    deviceHistory: UserLoginHistory[];
}

function LoginHistoryCard({deviceHistory}: Props): JSX.Element {
    return (<section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4">
            <p className="text-sm font-medium text-slate-500">Security details</p>
            <h2 className="text-lg font-semibold text-slate-900">Login History</h2>
        </div>
        <div className="space-y-4">
            {deviceHistory.map(his => (
                <div className="flex flex-col border rounded-lg px-2 py-1 w-fit">
                    <span className=" text-slate-900">Device Name: {his.name}</span>
                    <span className="text-start text-slate-900">Device IP: {his.ip}</span>
                    <span className="text-start text-slate-900">Date: {his.timestamp}</span>
                    <span className="text-start text-slate-900">Status: {his.status}</span>
                </div>
            ))}
        </div>
    </section>);
}

export default LoginHistoryCard;