import {createBrowserRouter} from "react-router-dom";
import RootLayout from "../layout/RootLayout.tsx";
import PublicLayout from "../layout/PublicLayout.tsx";
import Home from "../pages/Home.tsx";
import NotFound from "../pages/NotFound.tsx";
import AuthLayout from "../layout/AuthLayout.tsx";
import Login from "../pages/Login.tsx";
import Signup from "../pages/Signup.tsx";
import ChatScreen from "../pages/ChatScreen.tsx";
import ForgotPassword from "../pages/ForgotPassword.tsx";
import ForgotUsername from "../pages/ForgotUsername.tsx";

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
            path: "/forgot-password",
            element: <ForgotPassword/>
        },
        {
            path: "/forgot-username",
            element: <ForgotUsername/>
        },
        {
            path: "/test",
            element: <ChatScreen/>
        },
        {
            path: "*",
            element: <NotFound/>
        }
    ]
}]);

export default router;