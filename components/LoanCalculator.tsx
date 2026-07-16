"use client";

import { useState } from "react";
import Image from "next/image";
import CarImage from "@/public/assets/images/loan-car.png";
import ArrowUpRightIcon from "./icons/ArrowUpRightIcon";
import XIcon from "./icons/XIcon";

const tabs = ["Personal Loans", "Auto Loans", "House Loans"];

const AMOUNT_MIN = 1000;
const AMOUNT_MAX = 50000;
const AMOUNT_DEFAULT = 22633;

const TERM_MIN = 6;
const TERM_MAX = 60;
const TERM_DEFAULT = 25;

export default function LoanCalculator() {
  const [active, setActive] = useState(1);
  const [amount, setAmount] = useState(AMOUNT_DEFAULT);
  const [term, setTerm] = useState(TERM_DEFAULT);

  const amountPct = ((amount - AMOUNT_MIN) / (AMOUNT_MAX - AMOUNT_MIN)) * 100;
  const termPct = ((term - TERM_MIN) / (TERM_MAX - TERM_MIN)) * 100;

  return (
    <section className="bg-white py-8 md:py-[130px]">
      <div className="mx-auto max-w-[1120px] px-5">
        <div className="text-center">
          <h2 className="text-[44px] font-semibold text-[#1F3A6D]">
            Loan calculator
          </h2>
          <p className="mx-auto mt-4 max-w-[560px] text-sm leading-7 text-[#1F3A6D]">
            Through advanced online tools Jordan Kuwait Bank helps you
            plan your loan according to your current and future needs.
          </p>
        </div>

        <div className="mt-10 flex justify-center">
          <div className="flex rounded-full p-1 gap-2 md:gap-4">
            {tabs.map((tab, index) => (
              <button
                key={tab}
                onClick={() => setActive(index)}
                className={`rounded-full px-6 py-2 text-sm font-semibold transition ${active === index
                    ? "bg-[#1F3A6D] text-white"
                    : "bg-[#EDF4FB] text-[#173F77]"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-[28px]">
          <div className="lg:hidden">
            <div className="relative h-[200px] w-full">
              <Image src={CarImage} alt="" fill className="object-cover" />
            </div>

            <div className="space-y-6 bg-[#EAF5FD] p-5">
              <SliderRow
                label="Loan Amount"
                value={`${amount.toLocaleString()} JOD`}
                min={AMOUNT_MIN}
                max={AMOUNT_MAX}
                current={amount}
                onChange={setAmount}
                pct={amountPct}
                stat="8.6%"
                statLabel="Interest Rate"
              />
              <SliderRow
                label="Loan Term"
                value={`${term} Months`}
                min={TERM_MIN}
                max={TERM_MAX}
                current={term}
                onChange={setTerm}
                pct={termPct}
                stat="993.5 JOD"
                statLabel="Monthly Payement"
              />
                <div className="mt-6 flex justify-center lg:mt-8">
          <button className="md:hidden flex items-center gap-2 rounded-full bg-[#F7C63C] px-8 py-3 text-sm font-semibold text-[#173F77]">
            Apply Online <ArrowUpRightIcon className="w-2 h-2 font-bold" />
          </button>
        </div>
            </div>
          </div>

          <div className="hidden lg:grid lg:grid-cols-[315px_1fr]">
            <div className="relative">
              <Image
                src={CarImage}
                alt=""
                fill
                className="object-cover rounded-l-[28px]"
              />
            </div>

            <div className="bg-[#EAF5FD] px-8 py-8">
              <DesktopSliderRow
                label="Loan Amount"
                value={`${amount.toLocaleString()} JOD`}
                min={AMOUNT_MIN}
                max={AMOUNT_MAX}
                current={amount}
                defaultValue={AMOUNT_DEFAULT}
                onChange={setAmount}
                pct={amountPct}
                stat="8.6%"
                statLabel="Interest Rate"
              />
              <DesktopSliderRow
                label="Loan Term"
                value={`${term} Months`}
                min={TERM_MIN}
                max={TERM_MAX}
                current={term}
                defaultValue={TERM_DEFAULT}
                onChange={setTerm}
                pct={termPct}
                stat="993.5 JOD"
                statLabel="Monthly Payement"
                className="mt-6"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-center lg:mt-8">
          <button className="hidden md:flex items-center gap-2 rounded-full bg-[#F7C63C] px-8 py-3 text-sm font-semibold text-[#173F77]">
            Apply Online <ArrowUpRightIcon className="w-2 h-2 font-bold" />
          </button>
        </div>
      </div>

      <style jsx global>{`
        .jkb-range {
          -webkit-appearance: none;
          appearance: none;
          height: 4px;
          border-radius: 9999px;
          background: linear-gradient(
            to right,
            #1f3a6d 0%,
            #1f3a6d var(--pct, 0%),
            #cfe0f2 var(--pct, 0%),
            #cfe0f2 100%
          );
          outline: none;
        }
        .jkb-range::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 9999px;
          background: #2f7cf6;
          border: 3px solid #ffffff;
          box-shadow: 0 0 0 1px #2f7cf6;
          cursor: pointer;
        }
        .jkb-range::-moz-range-thumb {
          width: 18px;
          height: 18px;
          border-radius: 9999px;
          background: #2f7cf6;
          border: 3px solid #ffffff;
          box-shadow: 0 0 0 1px #2f7cf6;
          cursor: pointer;
        }
        .jkb-range::-moz-range-track {
          background: transparent;
        }
      `}</style>
    </section>
  );
}

function SliderRow({
  label,
  value,
  min,
  max,
  current,
  onChange,
  pct,
  stat,
  statLabel,
}: {
  label: string;
  value: string;
  min: number;
  max: number;
  current: number;
  onChange: (v: number) => void;
  pct: number;
  stat: string;
  statLabel: string;
}) {
  return (
    <div>
      <div className="mb-3 flex items-start justify-between text-sm">
        <span className="text-[#5B6B85]">{label}</span>
        <div className="flex items-start gap-4">
          <span className="font-semibold text-[#173F77]">{value}</span>
          <div className="text-right">
            <div className="font-semibold text-[#173F77]">{stat}</div>
            <div className="text-[11px] text-[#8493A8]">{statLabel}</div>
          </div>
        </div>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        value={current}
        onChange={(e) => onChange(Number(e.target.value))}
        className="jkb-range w-full"
        style={{ ["--pct" as string]: `${pct}%` }}
      />
    </div>
  );
}

function DesktopSliderRow({
  label,
  value,
  min,
  max,
  current,
  defaultValue,
  onChange,
  pct,
  stat,
  statLabel,
  className = "",
}: {
  label: string;
  value: string;
  min: number;
  max: number;
  current: number;
  defaultValue: number;
  onChange: (v: number) => void;
  pct: number;
  stat: string;
  statLabel: string;
  className?: string;
}) {
  return (
    <div
      className={`grid grid-cols-[1fr_150px_130px] items-center gap-6 ${className}`}
    >
      <div>
        <div className="mb-3 flex justify-between text-sm">
          <span className="text-[#5B6B85]">{label}</span>
          <span className="font-semibold text-[#173F77]">{value}</span>
        </div>

        <input
          type="range"
          min={min}
          max={max}
          value={current}
          onChange={(e) => onChange(Number(e.target.value))}
          className="jkb-range w-full"
          style={{ ["--pct" as string]: `${pct}%` }}
        />
      </div>

      <div className="flex items-center justify-between rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-[#173F77] shadow-[0_2px_10px_rgba(31,58,109,0.08)]">
        <span>{value}</span>
        <button
          type="button"
          aria-label={`Reset ${label}`}
          onClick={() => onChange(defaultValue)}
          className="text-[10px]"
        >
         <XIcon/>
        </button>
      </div>

      <div className="text-right">
        <h3 className="text-lg font-bold text-[#173F77]">{stat}</h3>
        <p className="text-xs text-[#8493A8]">{statLabel}</p>
      </div>
    </div>
  );
}