import type {JSX} from "react";
import Container from "../components/Container.tsx";
import UserProfileCard from "../components/Profile/UserProfileCard.tsx";
import type {UserDetails} from "../utils/types.ts";
import AccountCreationInfoCard from "../components/Profile/AccountCreationInfoCard.tsx";
import SecurityCard from "../components/Profile/SecurityCard.tsx";
import LoginHistoryCard from "../components/Profile/LoginHistoryCard.tsx";

const user: UserDetails = {
    name: "John Doe",
    desc: "Full-stack developer passionate about TypeScript and React.",
    email: "john.doe@example.com",
    emailLastUpdated: "19 July 2026",
    passwordLastUpdated: "20 July 2026",
    avatar: null,
    createInfo: {
        createdWith: "GOOGLE",
        createdAt: "2026-08-02T10:15:30Z",
    },
    loginHistory: [
        {
            name: "Chrome on Windows",
            ip: "192.168.1.10",
            timestamp: "2026-08-02T18:30:00Z",
            status: "ACTIVE",
        },
        {
            name: "Safari on iPhone",
            ip: "203.0.113.42",
            timestamp: "2026-08-01T21:45:12Z",
            status: "ACTIVE",
        },
        {
            name: "Firefox on Ubuntu",
            ip: "198.51.100.23",
            timestamp: "2026-07-30T09:12:44Z",
            status: "INACTIVE",
        },
    ],
};

function UserProfile(): JSX.Element {

    return (
        <Container className="items-start text-slate-900">
            <div className="w-full space-y-4">
                <UserProfileCard profile={user}/>
                <AccountCreationInfoCard profile={user}/>
                <SecurityCard user={user}/>
                <LoginHistoryCard deviceHistory={user.loginHistory}/>
            </div>
        </Container>
    );
}


export default UserProfile;
