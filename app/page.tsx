import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Problem from "@/components/Problem";
import Solution from "@/components/Solution";
import Technology from "@/components/Technology";
import UseCases from "@/components/UseCases";
import WhyNow from "@/components/WhyNow";

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-primary transition-colors">
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <Technology />
      <UseCases />
      <WhyNow />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
