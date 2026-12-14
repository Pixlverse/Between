import { AiSearch } from "@/components/sections/AiSearch";
import { Beyond } from "@/components/sections/Beyond";
import { Collective } from "@/components/sections/Collective";
import { Connections } from "@/components/sections/Connections";
import { Contact } from "@/components/sections/Contact";
import { FaqSection } from "@/components/sections/FaqSection";
import { Footer } from "@/components/sections/Footer";
import { Gap } from "@/components/sections/Gap";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Routes } from "@/components/sections/Routes";
import { Services } from "@/components/sections/Services";
import { Team } from "@/components/sections/Team";
import { Work } from "@/components/sections/Work";

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <Gap />
        <Collective />
        <Team />
        <Beyond />
        <Services />
        <Connections />
        <AiSearch />
        <Process />
        <Work />
        <Routes />
        <FaqSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
