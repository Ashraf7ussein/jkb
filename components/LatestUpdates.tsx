import Image from "next/image";

import News1 from "@/public/assets/images/news-1.png";
import News2 from "@/public/assets/images/news-2.png";
import News3 from "@/public/assets/images/news-3.png";
import ArrowUpRightIcon from "./icons/ArrowUpRightIcon";

const news = [
  {
    image: News1,
    date: "May 11, 2026",
    title:
      "Princess Sumaya bint El Hassan inaugurates the Security Operations Lab...",
  },
  {
    image: News2,
    date: "Apr 15, 2026",
    title:
      "KHCF and Jordan Kuwait Bank Sign Strategic Agreement",
  },
  {
    image: News3,
    date: "Apr 12, 2026",
    title:
      "Jordan Kuwait Bank Sponsors Economic Forum for Diplomatic Missions",
  },
];

export default function LatestUpdates() {
  return (
    <section className="bg-[#F8F8F8] py-24">
      <div className="mx-auto max-w-[1120px] px-5">
        <p className="mb-4 text-sm font-semibold text-[#0373BB]">
          Don't Miss
        </p>

        <h2 className="mb-12 text-[48px] font-bold leading-tight text-[#163A70]">
          Latest updates on Jordan Kuwait Bank
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {news.map((item) => (
            <article
              key={item.title}
              className="overflow-hidden rounded-[24px] bg-white shadow-lg"
            >
              <Image
                src={item.image}
                alt=""
                className="h-56 w-full object-cover"
              />

              <div className="p-6">
                <p className="text-xs text-[#A0A6AF]">
                  {item.date}
                </p>

                <h3 className="mt-4 text-[18px] font-semibold leading-7 text-[#202945]">
                  {item.title}
                </h3>

                <button className="flex items-center gap-2 mt-8 w-fit rounded-full bg-[#F9F2DB] px-6 py-3 text-sm font-bold text-[#1F3A6D]">
                  Read More <ArrowUpRightIcon className="w-2 h-2 font-bold" />
                </button>


              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}