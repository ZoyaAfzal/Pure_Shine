import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgressBar } from "@/components/layout/ScrollProgressBar";
import { Hero } from "@/components/sections/Hero";
import { LogoScroller } from "@/components/sections/LogoScroller";
import { Services } from "@/components/sections/Services";
import { ServicesCarousel } from "@/components/sections/ServicesCarousel";
import { Portfolio } from "@/components/sections/Portfolio";
import { About } from "@/components/sections/About";
import { Testimonials } from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { Contact } from "@/components/sections/Contact";
import { BookingForm } from "@/components/sections/BookingForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PureShine — Professional Home Cleaning" },
      {
        name: "description",
        content:
          "PureShine provides meticulous, eco-conscious home cleaning services. Book your consultation today.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-background text-foreground">
      <ScrollProgressBar />
      <Navbar />
      <Hero />
      <LogoScroller />
      <Services />
      <ServicesCarousel />
      <Portfolio />
      <About />
      <Testimonials />
      <Pricing />
      <Contact />
      <BookingForm />
      <Footer />
    </main>
  );
}
