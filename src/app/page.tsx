import Hero from "@/components/home/Hero";
import SelectedWork from "@/components/home/SelectedWork";
import About from "@/components/home/About";
import Experience from "@/components/home/Experience";
import Clients from "@/components/home/Clients";
import Tools from "@/components/home/Tools";
import Contact from "@/components/home/Contact";
import Reveal from "@/components/effects/Reveal";
import ClientsBurn from "@/components/home/ClientsBurn";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <About />
      <Experience />
      <Clients />
      <Tools />
      <Contact />
      <Reveal />
      <ClientsBurn />
    </>
  );
}
