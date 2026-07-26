import Container from "../components/Container.tsx";
import {Link} from "react-router-dom";
import {APP_NAME} from "../constants/constants.ts";

function Home() {
    return (
        <Container className="relative min-h-screen overflow-hidden justify-start items-stretch p-0">
            <div
                className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(65,90,119,0.45),_transparent_35%),radial-gradient(circle_at_top_right,_rgba(224,225,221,0.12),_transparent_30%),linear-gradient(180deg,#0D1B2A_0%,#08111D_100%)]"/>
            <div className="absolute left-[-8rem] top-24 h-64 w-64 rounded-full bg-duskblue/20 blur-3xl"/>
            <div className="absolute right-[-6rem] top-16 h-72 w-72 rounded-full bg-alabastergrey/10 blur-3xl"/>
            <div
                className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10 px-4 py-8 sm:px-6 lg:px-8">
                <header
                    className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-alabastergrey/70">
                            {APP_NAME}
                        </p>
                        <h1 className="mt-1 text-2xl font-semibold text-white sm:text-3xl">
                            Secure conversations, built to feel fast.
                        </h1>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <Link
                            to="/auth/login"
                            className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
                        >
                            Sign in
                        </Link>
                        <Link
                            to="/auth/signup"
                            className="rounded-full bg-alabastergrey px-4 py-2 text-sm font-semibold text-inkblack transition hover:bg-white"
                        >
                            Create account
                        </Link>
                    </div>
                </header>

                <main className="grid flex-1 items-center gap-8 lg:grid-cols-[1.25fr_0.75fr]">
                    <section className="space-y-8">
                        <div
                            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-alabastergrey/80 backdrop-blur">
                            <span className="h-2 w-2 rounded-full bg-emerald-400"/>
                            Live chat workspace for teams and individuals
                        </div>

                        <div className="max-w-3xl space-y-6">
                            <h2 className="text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
                                One place to
                                <span
                                    className="block bg-gradient-to-r from-alabastergrey via-white to-duskblue bg-clip-text text-transparent">
                                    start, chat, and scale.
                                </span>
                            </h2>
                            <p className="max-w-2xl text-base leading-7 text-alabastergrey/75 sm:text-lg">
                                Fortexa gives you a clean entry point into your workspace with a focused
                                interface, quick access to auth flows, and a chat screen ready for real use.
                            </p>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            <Link
                                to="/auth/signup"
                                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-inkblack transition hover:-translate-y-0.5 hover:bg-alabastergrey"
                            >
                                Get started free
                            </Link>
                            <Link
                                to="/test"
                                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/10"
                            >
                                Open chat screen
                            </Link>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-3">
                            {[
                                {value: "99.9%", label: "uptime-ready interface"},
                                {value: "< 2s", label: "fast route to chat"},
                                {value: "24/7", label: "always accessible"},
                            ].map((item) => (
                                <div key={item.label}
                                     className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur">
                                    <p className="text-2xl font-bold text-white">{item.value}</p>
                                    <p className="mt-1 text-sm text-alabastergrey/70">{item.label}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <aside className="grid gap-4">
                        <div
                            className="rounded-3xl border border-white/10 bg-prussianblue/80 p-5 shadow-2xl shadow-black/20 backdrop-blur">
                            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-alabastergrey/60">
                                Highlights
                            </p>
                            <div className="mt-5 space-y-4">
                                {[
                                    {
                                        title: "Polished onboarding",
                                        text: "Direct links into signup and login keep the first click path simple.",
                                    },
                                    {
                                        title: "Focused chat surface",
                                        text: "The chat route is one tap away from the landing page for quick demos.",
                                    },
                                    {
                                        title: "Designed for dark UI",
                                        text: "Layered gradients and glass panels match the app’s dark theme.",
                                    },
                                ].map((item) => (
                                    <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                        <div className="flex items-start gap-3">
                                            <div className="mt-1 h-2.5 w-2.5 rounded-full bg-alabastergrey"/>
                                            <div>
                                                <h3 className="font-semibold text-white">{item.title}</h3>
                                                <p className="mt-1 text-sm leading-6 text-alabastergrey/70">
                                                    {item.text}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                                <p className="text-sm font-medium text-alabastergrey/70">Primary flow</p>
                                <p className="mt-2 text-3xl font-bold text-white">Signup</p>
                                <p className="mt-2 text-sm leading-6 text-alabastergrey/65">
                                    New users can create an account from the homepage without extra navigation.
                                </p>
                            </div>
                            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                                <p className="text-sm font-medium text-alabastergrey/70">Secondary flow</p>
                                <p className="mt-2 text-3xl font-bold text-white">Login</p>
                                <p className="mt-2 text-sm leading-6 text-alabastergrey/65">
                                    Returning users jump straight back in with the sign-in route.
                                </p>
                            </div>
                        </div>
                    </aside>
                </main>
            </div>
        </Container>
    );
}

export default Home;
