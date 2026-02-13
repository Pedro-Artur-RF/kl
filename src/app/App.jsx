import { Header } from "../app/components/Header";
import { Hero } from "../app/components/Hero";
import { Services } from "../app/components/Services";
import { Contact } from "../app/components/Contact";
import { Footer } from "../app/components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Header />
      <Hero />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
}
