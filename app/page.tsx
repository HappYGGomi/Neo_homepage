import Hero from "@/components/Hero";
import Solutions from "@/components/Solutions";
import BusinessAreas from "@/components/BusinessAreas";
import About from "@/components/About";
import Vision from "@/components/Vision";
import History from "@/components/History";
import References from "@/components/References";
import Contact from "@/components/Contact";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  return (
    <main className="min-h-screen">
      <ScrollProgress />
      <Header />
      <Hero />
      <Solutions />
      <BusinessAreas />
      <About />
      <Vision />
      <History />
      <References />
      <Contact />
      <Footer />
    </main>
  );
}
