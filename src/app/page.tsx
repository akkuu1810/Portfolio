import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/hero/Hero";
import { Work } from "@/components/work/Work";
import { Approach } from "@/components/approach/Approach";
import { StackMap } from "@/components/stack/StackMap";
import { Experience } from "@/components/experience/Experience";
import { AboutContact } from "@/components/contact/AboutContact";
import { RevealObserver } from "@/components/ui/RevealObserver";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:text-bg"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <Approach />
        <StackMap />
        <Experience />
        <AboutContact />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
