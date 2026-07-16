"use client";

import { useState } from "react";
import Image from "next/image";
import CarImage from "@/public/assets/images/loan-car.png";

const tabs = [
  "Personal Loans",
  "Auto Loans",
  "House Loans",
];

export default function LoanCalculator() {
  const [active, setActive] = useState(1);
  const [amount, setAmount] = useState(22633);
  const [term, setTerm] = useState(25);

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-[1120px] px-5">
        <div className="text-center">
          <h2 className="text-[44px] font-bold text-[#163A70]">
            Loan calculator
          </h2>

          <p className="mx-auto mt-4 max-w-[560px] text-sm leading-7 text-[#6E7786]">
            Through advanced online tools Jordan Kuwait Bank helps you
            plan your loan according to your current and future needs.
          </p>
        </div>

        <div className="mt-10 flex justify-center">
          <div className="flex rounded-full bg-[#EDF4FB] p-1">
            {tabs.map((tab, index) => (
              <button
                key={tab}
                onClick={() => setActive(index)}
                className={`rounded-full px-6 py-2 text-sm transition ${
                  active === index
                    ? "bg-[#173F77] text-white"
                    : "text-[#173F77]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-[28px] bg-[#EDF4FB] p-8">
          <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
            <Image
              src={CarImage}
              alt=""
              className="rounded-2xl object-cover"
            />

            <div className="space-y-8">
              <div className="grid items-center gap-6 lg:grid-cols-[1fr_120px_120px]">
                <div>
                  <div className="mb-3 flex justify-between text-sm text-[#173F77]">
                    <span>Loan Amount</span>
                    <span>{amount} JOD</span>
                  </div>

                  <input
                    type="range"
                    min={1000}
                    max={50000}
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="w-full"
                  />
                </div>

                <div className="rounded-full bg-white py-3 text-center text-sm">
                  {amount} JOD
                </div>

                <div className="text-center">
                  <h3 className="text-lg font-bold text-[#173F77]">
                    8.8%
                  </h3>

                  <p className="text-xs text-[#6E7786]">
                    Interest Rate
                  </p>
                </div>
              </div>

              <div className="grid items-center gap-6 lg:grid-cols-[1fr_120px_120px]">
                <div>
                  <div className="mb-3 flex justify-between text-sm text-[#173F77]">
                    <span>Loan Term</span>
                    <span>{term} Months</span>
                  </div>

                  <input
                    type="range"
                    min={6}
                    max={60}
                    value={term}
                    onChange={(e) => setTerm(Number(e.target.value))}
                    className="w-full"
                  />
                </div>

                <div className="rounded-full bg-white py-3 text-center text-sm">
                  {term} Months
                </div>

                <div className="text-center">
                  <h3 className="text-lg font-bold text-[#173F77]">
                    993.5 JOD
                  </h3>

                  <p className="text-xs text-[#6E7786]">
                    Monthly Payment
                  </p>
                </div>
              </div>

              <button className="rounded-full bg-[#F7C63C] px-8 py-3 text-sm font-semibold text-[#173F77]">
                Apply Online →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}