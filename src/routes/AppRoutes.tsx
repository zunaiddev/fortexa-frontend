import {createBrowserRouter} from "react-router-dom";
import RootLayout from "../layout/RootLayout.tsx";
import PublicLayout from "../layout/PublicLayout.tsx";
import Home from "../pages/Home.tsx";
import NotFound from "../pages/NotFound.tsx";
import AuthLayout from "../layout/AuthLayout.tsx";
import Login from "../pages/Login.tsx";
import Signup from "../pages/Signup.tsx";
import ForgotPassword from "../pages/ForgotPassword.tsx";
import ForgotUsername from "../pages/ForgotUsername.tsx";
import ChatLayout from "../layout/ChatLayout.tsx";
import Chats from "../pages/Chats.tsx";
import Settings from "../pages/Settings.tsx";
import UserProfile from "../pages/UserProfile.tsx";

const router = createBrowserRouter([{
    path: "/",
    element: <RootLayout/>,
    children: [
        {
            path: "/",
            element: <PublicLayout/>,
            children: [
                {
                    index: true,
                    element: <Home/>
                }
            ]
        },
        {
            path: "/auth",
            element: <AuthLayout/>,
            children: [
                {
                    path: "/auth/login",
                    element: <Login/>
                },
                {
                    path: "/auth/signup",
                    element: <Signup/>
                }
            ]
        },
        {
            path: "/",
            element: <ChatLayout/>,
            children: [
                {path: "/chats", element: <Chats/>},
                {path: "/settings", element: <Settings/>},
                {path: "/profile", element: <UserProfile/>}
            ]
        },
        {
            path: "/forgot-password",
            element: <ForgotPassword/>
        },
        {
            path: "/forgot-username",
            element: <ForgotUsername/>
        },
        {
            path: "/test",
            element: null
        },
        {
            path: "*",
            element: <NotFound/>
        }
    ]
}]);

export default router;