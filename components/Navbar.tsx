"use client";

import { useEffect, useState } from "react";

import MenuIcon from "./icons/MenuIcon";
import ArrowUpRightIcon from "./icons/ArrowUpRightIcon";
import LogoIcon from "./icons/LogoIcon";
import SearchIcon from "./icons/SearchIcon";

const TOP_LINKS = [
    "Contact us",
    "Find JKB",
    "Help Center",
    "العربية",
];

const NAV_LINKS = [
    "Personal",
    "Business Banking",
    "Affluent",
    "Private Banking",
    "Digital",
];

const TABS = ["Accounts", "Cards", "Loans", "Offers"];

export default function Navbar() {
    const [activeNav, setActiveNav] = useState("Personal");
    const [activeTab, setActiveTab] = useState("Accounts");
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className="fixed inset-x-0 top-0 z-50 w-full">

            <div className="bg-[#24457A] text-white">
                <div className="mx-auto flex h-12 max-w-[1440px] items-center justify-center lg:justify-end gap-6 px-4 text-sm lg:px-[60px]">
                    {TOP_LINKS.map((item) => (
                        <button
                            key={item}
                            className="hover:text-[#FFD23B] transition-colors cursor-pointer"
                        >
                            {item}
                        </button>
                    ))}
                </div>
            </div>

            <div
                className={`text-white transition-all duration-300 ${scrolled ? "bg-[#081D47] shadow-lg" : "bg-transparent"
                    }`}
            >
                <div className="mx-auto max-w-[1440px]">

                    <div className="flex h-[84px] items-center justify-between px-4 lg:h-[92px] lg:px-[60px]">

                        <div className="flex items-center">

                            <button
                                className="mr-4 lg:hidden"
                                onClick={() => setMenuOpen(!menuOpen)}
                            >
                                <MenuIcon width={24} height={24} />
                            </button>

                            <LogoIcon className="w-[150px] lg:w-[220px]" />

                        </div>

                        <div className="hidden flex-1 justify-center lg:flex">

                            <nav className="flex items-center gap-10">

                                {NAV_LINKS.map((item) => (
                                    <button
                                        key={item}
                                        onClick={() => setActiveNav(item)}
                                        className={`relative pb-2 text-sm transition cursor-pointer

                    ${activeNav === item
                                                ? "text-white after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#FFD23B]"
                                                : "text-white/70 hover:text-white"
                                            }`}
                                    >
                                        {item}
                                    </button>
                                ))}

                            </nav>

                        </div>

                        <div className="flex items-center gap-6">

                            <button className="hidden lg:block">
                                <SearchIcon width={20} height={20} color="white" />
                            </button>

                            <button className="flex items-center gap-2 rounded-full bg-[#FFD23B] px-5 py-3 text-sm font-semibold text-[#081D47] transition hover:brightness-95">
                                Online Banking
                                <ArrowUpRightIcon />
                            </button>

                        </div>

                    </div>

                    <div className="hidden items-center justify-center gap-2 pb-6 lg:flex">

                        {TABS.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`rounded-full px-5 py-2 text-sm transition cursor-pointer

                ${activeTab === tab
                                        ? "bg-white text-[#081D47] font-medium"
                                        : "text-white/70 hover:text-white"
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}

                    </div>

                </div>

                {menuOpen && (
                    <div className="border-t border-white/10 bg-[#081D47] lg:hidden">

                        <div className="flex flex-col px-5 py-5">

                            {NAV_LINKS.map((item) => (
                                <button
                                    key={item}
                                    className="border-b border-white/10 py-3 text-left text-white"
                                >
                                    {item}
                                </button>
                            ))}

                            <div className="my-3 border-t border-white/20" />

                            {TABS.map((tab) => (
                                <button
                                    key={tab}
                                    className="py-3 text-left text-white/80"
                                >
                                    {tab}
                                </button>
                            ))}

                        </div>

                    </div>
                )}
            </div>

        </header>
    );
}