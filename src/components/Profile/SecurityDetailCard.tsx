import type {JSX} from "react";

interface Props {
    label: string;
    value: string;
    meta: string;
    actionLabel: string;
}

function SecurityDetailCard({label, value, meta, actionLabel}: Props): JSX.Element {
    return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
                <div>
                    <p className="text-sm font-medium text-slate-900">{label}</p>
                    <p className="text-xs text-slate-500">{meta}</p>
                </div>
                <button
                    type="button"
                    className="shrink-0 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                    {actionLabel}
                </button>
            </div>
            <p className="text-sm text-slate-700">{value}</p>
        </div>
    );
}

export default SecurityDetailCard;