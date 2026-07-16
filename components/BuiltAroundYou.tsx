import ArrowUpRightIcon from "@/components/icons/ArrowUpRightIcon";
import WalletIcon from "@/components/icons/WalletIcon";
import DigitalBankingIcon from "@/components/icons/DigitalBankingIcon";
import CardsIcon from "@/components/icons/CardsIcon";
import LoansIcon from "@/components/icons/LoansIcon";

const FEATURES = [
    {
        label: "Smart Accounts",
        description:
            "Flexible banking accounts designed for your daily life, savings, and future goals.",
        href: "/accounts",
        icon: WalletIcon,
    },
    {
        label: "Digital Banking",
        description:
            "Manage transfers, payments, and banking services anytime through JKB Mobile.",
        href: "/digital-banking",
        icon: DigitalBankingIcon,
    },
    {
        label: "Cards & Payments",
        description:
            "Secure cards with exclusive benefits, flexible spending, and global access.",
        href: "/cards-payments",
        icon: CardsIcon,
    },
    {
        label: "Loans & Financing",
        description:
            "Financing solutions tailored to support your personal and business ambitions.",
        href: "/loans-financing",
        icon: LoansIcon,
    },
];

export default function BuiltAroundYou() {
    return (
        <section className="bg-white py-[30px] lg:py-28">
            <div className="mx-auto max-w-[1120px] px-[32px]">

                <div className="mb-14 text-center">
                    <p className="mb-3 text-sm font-semibold text-[#0373BB]">
                        Your Everyday Banking
                    </p>

                    <h2 className="text-[34px] font-bold leading-tight text-[#1F3A6D] lg:text-[52px]">
                        Built Around You
                    </h2>
                </div>

                <div className="grid gap-4 md:gap-6 md:grid-cols-2">
                    {FEATURES.map((feature) => (
                        <a
                            key={feature.href}
                            href={feature.href}
                            className="group flex justify-between rounded-[24px] bg-[#EEF8FF] px-6 py-6 transition-all duration-300"
                        >
                            <div className="flex gap-5">
                                <feature.icon className="mt-1 h-7 w-7 shrink-0 text-[#1F3A6D]" />

                                <div>
                                    <h3 className="mb-2 text-[18px] font-semibold text-[#1F3A6D]">
                                        {feature.label}
                                    </h3>

                                    <p className="max-w-[290px] text-[14px] leading-6 text-[#838891]">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>

                            <ArrowUpRightIcon className="mt-1 h-5 w-5 shrink-0 text-[#1F3A6D] transition-transform duration-300" />
                        </a>
                    ))}
                </div>

            </div>
        </section>
    );
}