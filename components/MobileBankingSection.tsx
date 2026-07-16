import MobileBg from "@/public/assets/images/mobile-bg.png";
import Image from "next/image";
import GooglePlay from "./icons/GooglePlay";
import AppStore from "./icons/AppStore";

export default function MobileBankingSection() {
  return (
    <section className="relative overflow-hidden">

      <Image
        src={MobileBg}
        className="absolute inset-0 h-full w-full object-cover"
        alt=""
      />

      <div className="absolute inset-0" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between 
      px-4 pt-20 pb-10 lg:flex-row">

        <div className="max-w-xl text-white">

          <p className="mb-4 text-[#F6C33B]">
            JKB Mobile Banking App
          </p>

          <h2 className="text-5xl font-bold leading-tight">
            Mobile banking,
            <br />
            made thoughtful
          </h2>

          <p className="mt-6 max-w-md text-white">
            Manage your money on the go—check balances,
            pay bills and transfer funds, all from your phone.
          </p>

          <div className="mt-8 flex gap-4">
            < AppStore className="w-[140px]"/>
            <GooglePlay className="w-[140px]" />

          </div>

        </div>

      </div>
    </section>
  );
}