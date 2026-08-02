import {type ChangeEvent, type JSX, useState} from "react";
import CameraIcon from "../../Icons/CameraIcon.tsx";
import type {UserDetails} from "../../utils/types.ts";

interface Props {
    profile: UserDetails;
}

function UserProfileCard({profile}: Props): JSX.Element {
    const [photoUrl, setPhotoUrl] = useState(profile.avatar);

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

    return (<section className="rounded-2xl border border-slate-200 bg-slate-950 p-5 shadow-sm">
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
                <h1 className="text-2xl font-semibold text-white">{profile.name}</h1>
                <p className="mt-1 text-sm text-gray-200">
                    {profile.desc}
                </p>
            </div>
        </div>
    </section>);
}

export default UserProfileCard;