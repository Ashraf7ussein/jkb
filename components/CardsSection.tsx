"use client";

import { useState } from "react";
import Image from "next/image";

import CreditCard from "@/public/assets/images/credit-card.png";

const tabs = [
  {
    id: 1,
    title: "Credit Card",
    subtitle: "Credit Cards",
    heading:
      "Designed to ensure that you benefit from the unparalleled financial flexibility and optimal purchases that meet your needs, lifestyle, and your monthly income.",
    description:
      "The card can be used for purchases or cash withdrawals from ATMs available throughout the world carrying the MasterCard sign or from any Jordan Kuwait Bank branch.",
    image: CreditCard,
  },
  {
    id: 2,
    title: "Debit Card",
    subtitle: "Credit Cards",
    heading:
      "Designed to ensure that you benefit from the unparalleled financial flexibility and optimal purchases that meet your needs, lifestyle, and your monthly income.",
    description:
      "The card can be used for purchases or cash withdrawals from ATMs available throughout the world carrying the MasterCard sign or from any Jordan Kuwait Bank branch.",
    image: CreditCard,
  },
  {
    id: 3,
    title: "Prepaid Cards",
    subtitle: "Credit Cards",
    heading:
      "Designed to ensure that you benefit from the unparalleled financial flexibility and optimal purchases that meet your needs, lifestyle, and your monthly income.",
    description:
      "The card can be used for purchases or cash withdrawals from ATMs available throughout the world carrying the MasterCard sign or from any Jordan Kuwait Bank branch.",
    image: CreditCard,
  },
];

export default function CardsSection() {
  const [active, setActive] = useState(0);

  const card = tabs[active];

  return (
    <section className="bg-[#F7F7F8] py-20">
      <div className="mx-auto max-w-[1120px] px-5">
        {/* Tabs */}
        <div className="mb-10 flex justify-center">
          <div className="inline-flex rounded-full bg-white p-1 shadow-sm">
            {tabs.map((tab, index) => (
              <button
                key={tab.id}
                onClick={() => setActive(index)}
                className={`rounded-full px-6 py-2 text-sm font-medium transition-all duration-300 ${
                  active === index
                    ? "bg-[#F6C33B] text-[#1F3A6D]"
                    : "text-[#1F3A6D] hover:bg-gray-100"
                }`}
              >
                {tab.title}
              </button>
            ))}
          </div>
        </div>

        {/* Card */}
        <div className="overflow-hidden rounded-[28px] bg-white">
          <div className="grid lg:grid-cols-2">
            {/* Content */}
            <div className="flex flex-col justify-center p-8 lg:p-14">
              <p className="mb-4 text-sm text-[#6B7A99]">{card.subtitle}</p>

              <h2 className="text-[28px] font-semibold leading-tight text-[#143E73] lg:text-[36px]">
                {card.heading}
              </h2>

              <p className="mt-6 max-w-[470px] text-[15px] leading-7 text-[#768196]">
                {card.description}
              </p>

              <button className="mt-8 w-fit rounded-full bg-[#F5F5F5] px-6 py-3 text-sm font-medium text-[#1F3A6D] transition hover:bg-[#ECECEC]">
                Learn More →
              </button>
            </div>

            {/* Image */}
            <div className="relative min-h-[260px] lg:min-h-[420px]">
              <Image
                src={card.image}
                alt={card.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}