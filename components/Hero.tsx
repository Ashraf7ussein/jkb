"use client";

import Image from "next/image";
import HeroImage from "@/public/assets/images/heroImage.png";

export default function Hero() {
  return (
    <section className="relative h-[700px] overflow-hidden">
      <Image
        src={HeroImage}
        alt="Hero"
        fill
        priority
        className="object-cover object-center bg-[#1F3A6D]"
      />

      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] items-center justify-center px-6 text-center">
        <div className="max-w-[760px]">
          <h1 className="text-[40px] font-bold leading-tight text-white md:text-5xl lg:text-[64px]">
            A high-yield savings
            <br />
            account that recognizes
          </h1>

          <p className="mx-auto mt-6 max-w-[620px] text-sm leading-7 text-white/80 md:text-base">
            If you have an eligible account checking account and a qualifying
            savings account.
          </p>
        </div>
      </div>
    </section>
  );
}