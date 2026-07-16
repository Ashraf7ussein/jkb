import BuiltAroundYou from "@/components/BuiltAroundYou";
import Hero from "@/components/Hero";
import CardsSection from "@/components/CardsSection";
import MobileBankingSection from "@/components/MobileBankingSection";
import LoanCalculator from "@/components/LoanCalculator";
import LatestUpdates from "@/components/LatestUpdates";

export default function Home() {
  return (
    <div><Hero />
      <BuiltAroundYou />
      <CardsSection/>
      <MobileBankingSection/>
      <LoanCalculator/>
      <LatestUpdates/>
    </div>
  );
}
