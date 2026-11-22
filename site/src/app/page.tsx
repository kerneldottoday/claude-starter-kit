import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Configurator } from "@/components/Configurator";
import { Understand } from "@/components/Understand";
import { Promises } from "@/components/Promises";
import { Why } from "@/components/Why";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Configurator />
        <Understand />
        <Promises />
        <Why />
      </main>
      <Footer />
    </>
  );
}
