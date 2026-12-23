import About from "../components/home/About";
import Events from "../components/home/Events";
import Faq from "../components/home/Faq";
import Hero from "../components/home/Hero";
import Members from "../components/home/Members";
import JoinBand from "../components/JoinBand";
import { usePageTitle } from "../lib/usePageTitle";

function Home() {
  usePageTitle();
  return (
    <>
      <Hero />
      <About />
      <Events />
      <Members />
      <Faq />
      <JoinBand />
    </>
  );
}

export default Home;
