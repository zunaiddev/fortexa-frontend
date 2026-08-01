import type {ChangeEvent, JSX} from "react";
import {useEffect, useState} from "react";
import Container from "../components/Container.tsx";
import OAuthButtons from "../components/Fields/OAuthButtons.tsx";

const accountCreatedWith = "Google";
const accountCreatedOn = "July 14, 2026";
const emailLastUpdatedOn = "August 1, 2026";

function UserProfile(): JSX.Element {
    const [photoUrl, setPhotoUrl] = useState<string | null>(null);

    useEffect(() => {
        return () => {
            if (photoUrl) {
                URL.revokeObjectURL(photoUrl);
            }
        };
    }, [photoUrl]);

    function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0];

        if (!file) {
            return;
        }

        setPhotoUrl((currentUrl) => {
            if (currentUrl) {
                URL.revokeObjectURL(currentUrl);
            }

            return URL.createObjectURL(file);
        });
    }

    return (
        <Container className="items-start text-slate-900">
            <div className="w-full space-y-4">
                <section className="rounded-2xl border border-slate-200 bg-slate-950 p-5 shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <div
                                className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 text-2xl font-semibold text-slate-700">
                                {photoUrl ? (
                                    <img
                                        src={photoUrl}
                                        alt="Profile preview"
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <span>JC</span>
                                )}
                            </div>
                            <label
                                htmlFor="profile-photo"
                                className="absolute -bottom-1 -right-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
                                aria-label="Update profile photo"
                                title="Update profile photo"
                            >
                                <CameraIcon/>
                            </label>
                            <input
                                id="profile-photo"
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={handlePhotoChange}
                            />
                        </div>

                        <div className="min-w-0">
                            <p className="text-sm font-medium text-slate-500">User info</p>
                            <h1 className="text-2xl font-semibold text-slate-900">John Carter</h1>
                            <p className="mt-1 text-sm text-slate-600">
                                Simple profile details in one place.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between gap-3">
                        <div>
                            <p className="text-sm font-medium text-slate-500">Account created with</p>
                            <h2 className="text-lg font-semibold text-slate-900">{accountCreatedWith}</h2>
                        </div>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                            Created on {accountCreatedOn}
                        </span>
                    </div>

                    <p className="mt-3 text-sm text-slate-600">
                        This account was created with {accountCreatedWith}. If you switch to manual signup later,
                        it will show as manual.
                    </p>
                </section>

                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="mb-4">
                        <p className="text-sm font-medium text-slate-500">Sign in method</p>
                        <h2 className="text-lg font-semibold text-slate-900">Google or GitHub</h2>
                    </div>

                    <div className="space-y-3">
                        <OAuthButtons disabled={false}/>
                    </div>

                    <p className="mt-3 text-sm text-slate-600">
                        Use Google or GitHub to continue. No password is needed for this account.
                    </p>
                </section>

                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="mb-4">
                        <p className="text-sm font-medium text-slate-500">Profile details</p>
                        <h2 className="text-lg font-semibold text-slate-900">Email and password</h2>
                    </div>

                    <DetailRow
                        label="Email"
                        value="john.carter@example.com"
                        meta={`Last updated ${emailLastUpdatedOn}`}
                        actionLabel="Edit"
                    />

                    <div className="h-3"/>

                    <DetailRow
                        label="Password"
                        value="Not set"
                        meta="Password login is not enabled for this account"
                        actionLabel="Change"
                    />
                </section>
            </div>
        </Container>
    );
}

function DetailRow({
                       label,
                       value,
                       meta,
                       actionLabel,
                   }: {
    label: string;
    value: string;
    meta: string;
    actionLabel: string;
}): JSX.Element {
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

function CameraIcon(): JSX.Element {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-1.5-3z"/>
            <circle cx="12" cy="13" r="3.5"/>
        </svg>
    );
}

export default UserProfile;
