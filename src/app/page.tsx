import Hero from "./components/home/Hero";
import Intro from "./components/home/Intro";
import Doors from "./components/home/Doors";
import TerrainSection from "./components/home/TerrainSection";
import Band from "./components/home/Band";
import Contact from "./components/home/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Doors />
      <TerrainSection />
      <Band />
      <Contact />
    </>
  );
}
