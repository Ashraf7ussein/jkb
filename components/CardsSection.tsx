"use client";

import { useState } from "react";
import Image from "next/image";
import CreditCard from "@/public/assets/images/credit-card.png";
import ArrowUpRightIcon from "./icons/ArrowUpRightIcon";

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
    <section className="bg-[#F7F7F8] py-6 md:py-20">
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="mb-12 flex justify-center">
          <div className="inline-flex rounded-full bg-white p-2">
            {tabs.map((tab, index) => (
              <button
                key={tab.id}
                onClick={() => setActive(index)}
                className={`cursor-pointer rounded-full px-3.5 md:px-6 py-2 text-sm font-bold transition-all duration-300 ${
                  active === index
                    ? "bg-[#F6C33B] text-[#1F3A6D]"
                    : "text-[#1F3A6D]"
                }`}
              >
                {tab.title}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-[28px] bg-white">
          <div className="grid lg:grid-cols-2">
            <div className="flex flex-col justify-center p-12 lg:p-14">
              <p className="mb-4 text-sm text-[#1F3A6D]">{card.subtitle}</p>

              <h2 className="text-[28px] font-semibold leading-tight text-[#143E73] lg:text-[36px]">
                {card.heading}
              </h2>

              <p className="mt-6 max-w-[470px] text-[15px] leading-7 text-[#0373BB]">
                {card.description}
              </p>

              <button className="flex items-center gap-2 mt-8 w-fit rounded-full bg-[#F9F2DB] px-6 py-3 text-sm font-bold text-[#1F3A6D]">
                Learn More <ArrowUpRightIcon className="w-2 h-2 font-bold" />
              </button>
            </div>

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