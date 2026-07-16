import BuiltAroundYou from "@/components/BuiltAroundYou";
import Hero from "@/components/Hero";
import CardsSection from "@/components/CardsSection";
import MobileBankingSection from "@/components/MobileBankingSection";

export default function Home() {
  return (
    <div><Hero />
      <BuiltAroundYou />
      <CardsSection/>
      <MobileBankingSection/>
    </div>
  );
}
