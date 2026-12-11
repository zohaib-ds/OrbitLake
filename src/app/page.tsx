import Nav from "@/components/Nav";
import Hero from "@/components/sections/Hero";
import TrustedBy from "@/components/sections/TrustedBy";
import Showcase from "@/components/sections/Showcase";
import Services from "@/components/sections/Services";
import Architecture from "@/components/sections/Architecture";
import Approach from "@/components/sections/Approach";
import Principles from "@/components/sections/Principles";
import Work from "@/components/sections/Work";
import Founder from "@/components/sections/Founder";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import { availability } from "@/lib/assets";
import { certifications, founders, work } from "@/content/site";

export default function Home() {
  // Which photos have been added to /public yet (checked when the site is built)
  const images = availability([
    ...founders.people.map((p) => p.photo),
    ...work.map((w) => w.image),
    ...certifications.map((c) => c.image),
  ]);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <TrustedBy />
        <Showcase />
        <Services />
        <Architecture />
        <Approach />
        <Principles />
        <Work images={images} />
        <Founder images={images} />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
