import { Link } from "react-router-dom";
import { FaGlobe } from "react-icons/fa6";
import { LuExternalLink } from "react-icons/lu";
import { HiArrowRight } from "react-icons/hi2";
import { useState } from "react";
import LeaveWebsite from "../Component/LeaveWebsite";

function FooterMain({ onSelectRegion }) {

    /* Style */
    const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500";

    /* State */
    const [pendingItem, setPendingItem] = useState(null);

    /* Array of object */
    const links = [
        {
            id: 1,
            label: "About our Company",
            link: "https://corporate.pokemon.com/en-us/",
        },
        {
            id: 2,
            label: "Parents Guide",
            link: "https://www.pokemon.com/us/parents-guide/",
        },
        {
            id: 3,
            label: "Customer Service",
            link: "https://support.pokemon.com/hc/en-us",
        },
        {
            id: 4,
            label: "Careers",
            link: null, // akan dirender sebagai button
        },
        {
            id: 5,
            label: "Press Site",
            link: null, // akan dirender sebagai button
        },
    ];
    const socials = [
        {
            id: "youtube",
            label: "YouTube",
            src: `${process.env.PUBLIC_URL}/footerSocial/youtube.svg`,
        },
        {
            id: "twitch",
            label: "Twitch",
            src: `${process.env.PUBLIC_URL}/footerSocial/twitch.svg`,
        },
        {
            id: "instagram",
            label: "Instagram",
            src: `${process.env.PUBLIC_URL}/footerSocial/instagram.svg`,
        },
        {
            id: "tiktok",
            label: "TikTok",
            src: `${process.env.PUBLIC_URL}/footerSocial/tiktok.svg`,
        },
        {
            id: "snapchat",
            label: "Snapchat",
            src: `${process.env.PUBLIC_URL}/footerSocial/snapchat.svg`,
        },
        {
            id: "facebook",
            label: "Facebook",
            src: `${process.env.PUBLIC_URL}/footerSocial/facebook.svg`,
        },
        {
            id: "pinterest",
            label: "Pinterest",
            src: `${process.env.PUBLIC_URL}/footerSocial/pinterest.svg`,
        },
        {
            id: "threads",
            label: "Threads",
            src: `${process.env.PUBLIC_URL}/footerSocial/threads.svg`,
        },
        {
            id: "x",
            label: "X",
            src: `${process.env.PUBLIC_URL}/footerSocial/x.svg`,
        },
    ];
    const legal = [
        {
            id: 1,
            label: "Terms of Use",
            link: "https://www.pokemon.com/us/legal/terms-of-use",
        },
        {
            id: 2,
            label: "Privacy Notice",
            link: "https://www.pokemon.com/us/legal/privacy-notice",
        },
        {
            id: 3,
            label: "Legal Info",
            link: "https://www.pokemon.com/us/legal/information",
        },
        {
            id: 4,
            label: "Cookie Page",
            link: "https://www.pokemon.com/us/legal/cookie-page",
        },
        {
            id: 5,
            label: "Security",
            link: "https://www.pokemon.com/us/security/vulnerability-disclosure-program",
        },
    ];

    const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

    /* Render Array of object */

    const renderLink = links.map((item) => {
        if (item.link) {
            return (
                <Link
                    key={item.id}
                    to={item.link}
                    className={`hover:text-blue-500 hover:underline hover:decoration-blue-500 transition-colors duration-200 ${focus}`}
                >
                    {item.label}
                </Link>
            );
        }

        return (
            <button
                key={item.id}
                type="button"
                onClick={() => setPendingItem(item)}
                className={`hover:text-blue-500 hover:underline hover:decoration-blue-500 transition-colors duration-200 ${focus}`}
            >
                {item.label} <LuExternalLink className="inline" />
            </button>
        );
    });


    const renderLegal = legal.map((item) => {
        return(
            <Link key={item.id} to={item.link} className={`hover:underline ${focus}`}>{item.label}</Link>
        );
    });

    const renderSocials = socials.map((item) => (
        <button
            key={item.id}
            className="group inline-flex items-center justify-center p-2"
        >
            <img
                src={item.src}
                alt=""
                className="h-8 w-8 transition-opacity duration-500 group-hover:opacity-40 active:outline-2 outline-blue-500"
            />
        </button>
    ));

    return (
        <footer className="bg-white text-emerald-950">
            <section className="mx-auto max-w-7xl px-6 py-8 sm:py-12">
                <div className="grid gap-4 sm:grid-cols-2 lg:gap-6">

                    <button
                        type="button"
                        className="flex w-full items-center gap-4 rounded-2xl bg-[#a4ddf1] px-4 py-3 text-left transition duration-300 ease-out hover:-translate-y-2 hover:bg-[#00c3ed] focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-blue-600 active:outline active:outline-2 active:outline-offset-2 active:outline-blue-600 lg:gap-6 lg:px-6 lg:py-4"
                    >
                        <img
                            src={`${process.env.PUBLIC_URL}/emailFooter.svg`}
                            alt="email"
                            aria-hidden="true"
                            className="h-20 w-20 shrink-0 object-contain lg:h-28 lg:w-28"
                        />
                            <span className="flex-1">
                            <span className="block text-xl font-bold lg:text-2xl">Get Pokémon Emails</span>
                            <span className="mt-2 hidden lg:block">Stay up-to-date on the world of Pokémon!</span>
                            </span>
                            <HiArrowRight aria-hidden="true" className="h-5 w-5 shrink-0" />

                    </button>

                    <a
                        href="https://community.pokemon.com/en-us"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center gap-4 rounded-2xl bg-[#ffeba6] px-4 py-3 text-left transition duration-300 ease-out hover:-translate-y-2 hover:bg-[#ffbe00] focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-blue-600 active:outline active:outline-2 active:outline-offset-2 active:outline-blue-600 lg:gap-6 lg:px-6 lg:py-4"
                    >
                        <img
                            src={`${process.env.PUBLIC_URL}/footerForums.svg`}
                            alt="forum"
                            aria-hidden="true"
                            className="h-20 w-20 shrink-0 object-contain lg:h-28 lg:w-28"
                        />
                            <span className="flex-1">
                            <span className="block text-xl font-bold lg:text-2xl">Pokémon Forums</span>
                            <span className="mt-2 hidden lg:block">Discuss all things Pokémon!</span>
                            </span>
                            <HiArrowRight aria-hidden="true" className="h-5 w-5 shrink-0" />
                    </a>

                </div>

                <div className="mt-12 flex flex-col items-center gap-12 text-center lg:mt-16 lg:grid lg:grid-cols-[1fr_2fr_1fr] lg:items-start lg:gap-8">
                    <div className="flex flex-col items-center gap-6 lg:col-start-2 lg:row-start-1">
                        <img src={`${process.env.PUBLIC_URL}/pokemonCompanyLogo.svg`} alt="Logo Company"/>
                        <div className="flex flex-wrap justify-center gap-3">
                            {renderSocials}
                        </div>
                        <button
                            type="button"
                            onClick={onSelectRegion}
                            className={`rounded-md border border-current px-7 py-3 transition-colors duration-200 hover:bg-black hover:text-white active:outline active:outline-2 active:outline-blue-500 ${focus}`}
                        >
                            <FaGlobe className="inline mr-1.5" /> Select a Country/Region →
                        </button>
                    </div>

                    <nav aria-label="Perusahaan" className="flex flex-col items-center gap-3.5 lg:col-start-1 lg:row-start-1 lg:items-start">
                        {renderLink}
                        <LeaveWebsite
                            open={pendingItem !== null}
                            onCancel={() => setPendingItem(null)}
                            onContinue={() => {
                                window.open(pendingItem.url, "_blank", "noopener,noreferrer");
                                setPendingItem(null);
                            }}
                        />
                    </nav>

                    <div className="lg:col-start-3 lg:row-start-1 lg:justify-self-end hover:opacity-40 cursor-pointer">
                        <img
                            src={`${process.env.PUBLIC_URL}/bbbFooter.svg`}
                            alt="BBB National Programs CARU COPPA Safe Harbor"
                            className="h-auto w-48"
                        />
                    </div>
                </div>
            </section>

            <div
                className="group relative z-10 flex justify-center py-3 cursor-pointer [clip-path:inset(-100px_0_0_0)]"
                onClick={toTop}
                style={{
                    background: `url(${process.env.PUBLIC_URL}/footerBg.png) center top / cover no-repeat`,
                }}
                >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#6366f1]/10 transition-colors duration-500 group-hover:bg-[#6366f1]/25"
                />

                <img
                    src={`${process.env.PUBLIC_URL}/footerKiri.png`}
                    alt=""
                    className="pointer-events-none absolute left-1/2 -ml-[305px] -top-3 hidden w-44 transition-transform duration-500 ease-out group-hover:-translate-y-7 sm:block"
                />

                <p className={`relative z-10 flex flex-col items-center ${focus}`}>
                    <span
                        aria-hidden="true"
                        className="text-2xl leading-none transition-transform duration-300 group-hover:-translate-y-1.5"
                    >
                        ↑
                    </span>
                    <span>Back to top</span>
                </p>

                <img
                    src={`${process.env.PUBLIC_URL}/footerKanan.png`}
                    alt=""
                    className="pointer-events-none absolute left-1/2 ml-[140px] -top-1 hidden w-11 transition-transform duration-500 ease-out group-hover:-translate-y-7 sm:block"
                />
            </div>

            <section className="flex flex-col items-center gap-4 bg-[#202120] px-6 py-4 text-center text-xs text-white sm:flex-row sm:justify-between">
                <nav aria-label="Legal" className="flex flex-wrap justify-center gap-6">
                    {renderLegal}
                </nav>
                <span>
                    ©{new Date().getFullYear()} Pokémon. ©1995 - {new Date().getFullYear()} Nintendo/Creatures Inc./GAME FREAK inc. TM, ®Nintendo.
                </span>
            </section>
        </footer>
    );
}

export default FooterMain;