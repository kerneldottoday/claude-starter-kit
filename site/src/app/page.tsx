import { Header } from "@/components/Header";
import { Hero, Verified } from "@/components/Hero";
import { Configurator } from "@/components/Configurator";
import { Understand } from "@/components/Understand";
import { Promises } from "@/components/Promises";
import { Ready, Why } from "@/components/Why";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Configurator />
        <Verified />
        <Understand />
        <Promises />
        <Why />
        <Ready />
      </main>
      <Footer />
    </>
  );
}
