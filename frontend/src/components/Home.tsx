import { Link } from "react-router-dom";
import { ImageIcon, MessageCircle, ShieldCheck, Smartphone, Users, Zap } from "lucide-react";

const features = [
    {
        icon: <Zap size={26} />,
        title: "Gyors üzenetküldés",
        text: "Az üzeneteid pillanatok alatt megérkeznek, így a beszélgetés soha nem akad el.",
    },
    {
        icon: <Smartphone size={26} />,
        title: "Telefonon és gépen",
        text: "Ugyanúgy működik mobilon, laptopon és asztali gépen, bárhol folytathatod.",
    },
    {
        icon: <Users size={26} />,
        title: "Barátok",
        text: "Keress rá bárkire, jelöld be barátnak, és már kezdhetitek is a beszélgetést.",
    },
    {
        icon: <ImageIcon size={26} />,
        title: "Képek, videók, fájlok",
        text: "Ne csak szöveget küldj: oszd meg a képeidet, videóidat és fájljaidat is.",
    },
    {
        icon: <ShieldCheck size={26} />,
        title: "Biztonságos",
        text: "A beszélgetéseidhez csak bejelentkezés után férsz hozzá, senki más nem látja őket.",
    },
    {
        icon: <MessageCircle size={26} />,
        title: "Egyszerű és átlátható",
        text: "Letisztult felület, amit bárki azonnal megért, nincs fölösleges bonyolítás.",
    },
];

function Home() {
    return (
        <div className="flex flex-1 flex-col">
            <section className="flex flex-col items-center bg-linear-to-br from-blue-500 to-violet-600 px-5 py-20 text-center text-white md:py-28">
                <h1 className="max-w-3xl text-4xl font-extrabold md:text-6xl">
                    Beszélgess a barátaiddal, bárhol, bármikor.
                </h1>
                <p className="mt-5 max-w-xl text-lg opacity-90">
                    A ChatApp egy egyszerű és gyors chat alkalmazás, amivel könnyedén tarthatod a kapcsolatot a
                    barátaiddal.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Link
                        to="/register"
                        className="rounded-full bg-white px-8 py-3 font-bold text-blue-600 transition hover:scale-105"
                    >
                        Kezdjük el
                    </Link>
                    <Link
                        to="/login"
                        className="rounded-full border-2 border-white px-8 py-3 font-bold text-white transition hover:scale-105"
                    >
                        Már van fiókom
                    </Link>
                </div>
            </section>

            <section className="px-5 py-16 md:py-20">
                <h2 className="text-center text-3xl font-bold md:text-4xl">Miért használd a ChatApp-ot?</h2>
                <p className="mx-auto mt-3 max-w-xl text-center text-gray-500">
                    Minden megvan benne, ami egy jó beszélgetéshez kell.
                </p>

                <div className="mx-auto mt-10 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature, index) => (
                        <div
                            key={`feature-${index}`}
                            className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-1 hover:shadow-md"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                                {feature.icon}
                            </div>
                            <h3 className="mt-4 text-lg font-bold">{feature.title}</h3>
                            <p className="mt-2 text-gray-500">{feature.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="px-5 pb-16">
                <div className="mx-auto flex max-w-5xl flex-col items-center rounded-3xl bg-linear-to-br from-blue-500 to-violet-600 px-6 py-12 text-center text-white">
                    <h2 className="text-2xl font-bold md:text-3xl">Készen állsz?</h2>
                    <p className="mt-2 opacity-90">Regisztrálj ingyen, és írj az első barátodnak még ma.</p>
                    <Link
                        to="/register"
                        className="mt-6 rounded-full bg-white px-8 py-3 font-bold text-blue-600 transition hover:scale-105"
                    >
                        Regisztráció
                    </Link>
                </div>
            </section>

            <footer className="border-t border-gray-200 py-6 text-center text-sm text-gray-500">
                © 2026 ChatApp
            </footer>
        </div>
    );
}

export default Home;