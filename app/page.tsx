import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Tokenomics from "@/components/Tokenomics";
import Roadmap from "@/components/Roadmap";
import HowToBuy from "@/components/HowToBuy";
import Team from "@/components/Team";
import FAQ from "@/components/FAQ";
import WhitelistForm from "@/components/WhitelistForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Tokenomics />
      <Roadmap />
      <HowToBuy />
      <Team />
      <FAQ />
      <WhitelistForm />
      <Footer />
    </main>
  );
}