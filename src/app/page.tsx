import Hero from "@/components/Hero/Hero";
import About from "@/components/About/About";
import Throwback from "@/components/Throwback/Throwback";
import Testimonials from "@/components/Testimonials/Testimonials";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Throwback />
      <Testimonials />
    </main>
  );
}
