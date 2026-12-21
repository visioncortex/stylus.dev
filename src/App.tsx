import { PaintFilter } from "./components/Backdrop";
import Download from "./components/Download";
import FeatureArea from "./components/FeatureArea";
import Footer from "./components/Footer";
import Formats from "./components/Formats";
import GetStarted from "./components/GetStarted";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import OpenSource from "./components/OpenSource";
import Why from "./components/Why";
import { AREAS } from "./site";

export default function App() {
  return (
    <>
      <PaintFilter />
      <Nav />
      <main>
        <Hero />
        <Why />
        {AREAS.map((area, i) => (
          <FeatureArea key={area.id} area={area} flip={i % 2 === 1}>
            {area.id === "history" && <Formats />}
          </FeatureArea>
        ))}
        <OpenSource />
        <GetStarted />
        <Download />
      </main>
      <Footer />
    </>
  );
}
